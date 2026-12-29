import "../config/dotenv.config.js";
import { randomUUID } from "crypto";
import { spawn } from "child_process";

const TIMEOUT_MS = 5000;
const MAX_OUTPUT_BYTES = 1024 * 1024;

const readIntegerSetting = (name, defaultValue, minimum) => {
  const setting = process.env[name];
  if (setting === undefined || setting === "") return defaultValue;

  const value = Number(setting);
  if (!Number.isInteger(value) || value < minimum) {
    throw new Error(`${name} must be an integer greater than or equal to ${minimum}`);
  }

  return value;
};

const MAX_CONCURRENT_EXECUTIONS = readIntegerSetting(
  "PYTHON_EXECUTION_CONCURRENCY",
  5,
  1,
);
const MAX_QUEUED_EXECUTIONS = readIntegerSetting(
  "PYTHON_EXECUTION_QUEUE_LIMIT",
  20,
  0,
);
const QUEUE_TIMEOUT_MS = readIntegerSetting(
  "PYTHON_EXECUTION_QUEUE_TIMEOUT_MS",
  30000,
  1,
);

const waitingExecutions = [];
const activeExecutions = new Set();
let isShuttingDown = false;
let idleWaiters = [];

const executionFailure = (type, message) => ({
  success: false,
  type,
  message,
});

const clearWaitingExecution = (execution) => {
  clearTimeout(execution.queueTimer);
  if (execution.signal && execution.abortHandler) {
    execution.signal.removeEventListener("abort", execution.abortHandler);
  }
};

const removeWaitingExecution = (execution) => {
  const index = waitingExecutions.indexOf(execution);
  if (index !== -1) waitingExecutions.splice(index, 1);
};

const notifyWhenIdle = () => {
  if (activeExecutions.size !== 0) return;

  for (const resolve of idleWaiters) resolve();
  idleWaiters = [];
};

const startExecution = (execution) => {
  clearWaitingExecution(execution);

  if (execution.signal?.aborted) {
    execution.resolve(executionFailure("CANCELLED", "Execution was cancelled"));
    return;
  }

  const controller = new AbortController();
  const abortRunningExecution = () => controller.abort();

  if (execution.signal) {
    execution.signal.addEventListener("abort", abortRunningExecution, {
      once: true,
    });
    if (execution.signal.aborted) controller.abort();
  }

  const activeExecution = { controller };
  activeExecutions.add(activeExecution);

  Promise.resolve()
    .then(() => execution.run(controller.signal))
    .then(execution.resolve)
    .catch((error) => {
      execution.resolve(
        executionFailure("SYSTEM_ERROR", error.message || "Python execution failed"),
      );
    })
    .finally(() => {
      if (execution.signal) {
        execution.signal.removeEventListener("abort", abortRunningExecution);
      }

      activeExecutions.delete(activeExecution);
      startWaitingExecutions();
      notifyWhenIdle();
    });
};

const startWaitingExecutions = () => {
  while (
    !isShuttingDown &&
    activeExecutions.size < MAX_CONCURRENT_EXECUTIONS &&
    waitingExecutions.length > 0
  ) {
    const execution = waitingExecutions.shift();
    startExecution(execution);
  }
};

const queueExecution = (run, signal) => {
  if (isShuttingDown) {
    return Promise.resolve(
      executionFailure("SERVICE_UNAVAILABLE", "Python execution service is shutting down"),
    );
  }

  if (signal?.aborted) {
    return Promise.resolve(executionFailure("CANCELLED", "Execution was cancelled"));
  }

  return new Promise((resolve) => {
    const execution = { run, signal, resolve, queueTimer: null, abortHandler: null };

    if (activeExecutions.size < MAX_CONCURRENT_EXECUTIONS) {
      startExecution(execution);
      return;
    }

    if (waitingExecutions.length >= MAX_QUEUED_EXECUTIONS) {
      resolve(
        executionFailure(
          "QUEUE_FULL",
          "Python execution queue is full. Please try again shortly.",
        ),
      );
      return;
    }

    execution.queueTimer = setTimeout(() => {
      removeWaitingExecution(execution);
      clearWaitingExecution(execution);
      resolve(
        executionFailure(
          "QUEUE_TIMEOUT",
          "Python execution did not start before the queue wait limit. Please try again.",
        ),
      );
      startWaitingExecutions();
    }, QUEUE_TIMEOUT_MS);

    if (signal) {
      execution.abortHandler = () => {
        removeWaitingExecution(execution);
        clearWaitingExecution(execution);
        resolve(executionFailure("CANCELLED", "Execution was cancelled"));
        startWaitingExecutions();
      };
      signal.addEventListener("abort", execution.abortHandler, { once: true });
    }

    waitingExecutions.push(execution);
  });
};

const runPythonContainer = (code, input, signal) =>
  new Promise((resolve) => {
    if (signal.aborted) {
      resolve(executionFailure("CANCELLED", "Execution was cancelled"));
      return;
    }

    const containerName = `python-run-${randomUUID()}`;
    let output = "";
    let errorOutput = "";
    let timedOut = false;
    let outputExceeded = false;
    let cancelled = false;
    let inputError = null;
    let settled = false;
    let outputBytes = 0;
    let stopRequested = false;

    const python = spawn("docker", [
      "run",
      "--rm",
      "--name", containerName,
      "-i",

      // Network restriction
      "--network", "none",

      // Resource restrictions
      "--memory", "128m",
      "--cpus", "0.5",
      "--pids-limit", "64",

      // Container security
      "--cap-drop", "ALL",
      "--security-opt", "no-new-privileges",
      "--user", "65534:65534",

      // Filesystem restrictions
      "--read-only",
      "--tmpfs", "/tmp:rw,noexec,nosuid,size=64m",

      "python:3.12",
      "python", "-c", code,
    ]);

    const stopContainer = () => {
      if (stopRequested) return;
      stopRequested = true;

      try {
        const killer = spawn("docker", ["kill", containerName]);
        killer.on("error", (error) => {
          console.error("Failed to stop Python container:", error.message);
        });
      } catch (error) {
        console.error("Failed to stop Python container:", error.message);
      }
    };

    const abortExecution = () => {
      cancelled = true;
      stopContainer();
    };

    const timeout = setTimeout(() => {
      timedOut = true;
      stopContainer();
    }, TIMEOUT_MS);

    const collectOutput = (target, data) => {
      if (settled || outputExceeded) return;

      const chunk = data.toString();
      const bytes = Buffer.byteLength(chunk);

      if (outputBytes + bytes > MAX_OUTPUT_BYTES) {
        outputExceeded = true;
        stopContainer();
        return;
      }

      outputBytes += bytes;
      if (target === "stdout") output += chunk;
      else errorOutput += chunk;
    };

    python.stdout.on("data", (data) => collectOutput("stdout", data));
    python.stderr.on("data", (data) => collectOutput("stderr", data));

    python.stdin.on("error", () => {
      // The process may exit before all input is written.
    });

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      signal.removeEventListener("abort", abortExecution);
      resolve(result);
    };

    python.on("error", (error) => {
      finish(executionFailure("SYSTEM_ERROR", error.message));
    });

    python.on("close", (exitCode) => {
      if (settled) return;

      if (cancelled) {
        return finish(executionFailure("CANCELLED", "Execution was cancelled"));
      }
      if (timedOut) {
        return finish(executionFailure("TIMEOUT", "Code execution timed out"));
      }
      if (inputError) {
        return finish(executionFailure("SYSTEM_ERROR", inputError.message));
      }
      if (outputExceeded) {
        return finish(
          executionFailure("OUTPUT_LIMIT", "Output exceeded the 1 MB limit"),
        );
      }
      if (exitCode !== 0) {
        return finish({
          success: false,
          type: "RUNTIME_ERROR",
          output: errorOutput.slice(0, 5000),
        });
      }

      return finish({ success: true, type: "SUCCESS", output });
    });

    signal.addEventListener("abort", abortExecution, { once: true });
    if (signal.aborted) abortExecution();
    try {
      python.stdin.end(input);
    } catch (error) {
      inputError = error;
      stopContainer();
    }
  });

export const executePython = (code, input = "", { signal } = {}) =>
  queueExecution(
    (executionSignal) => runPythonContainer(code, input, executionSignal),
    signal,
  );

export const shutdownPythonExecutions = async () => {
  isShuttingDown = true;

  while (waitingExecutions.length > 0) {
    const execution = waitingExecutions.shift();
    clearWaitingExecution(execution);
    execution.resolve(
      executionFailure(
        "SERVICE_UNAVAILABLE",
        "Python execution service is shutting down",
      ),
    );
  }

  if (activeExecutions.size === 0) return;

  await new Promise((resolve) => idleWaiters.push(resolve));
};
