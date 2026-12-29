import { EventEmitter } from "events";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { spawnMock } = vi.hoisted(() => ({ spawnMock: vi.fn() }));
vi.mock("child_process", () => ({ spawn: spawnMock }));

const createChildProcess = () => {
  const child = new EventEmitter();
  child.stdout = new EventEmitter();
  child.stderr = new EventEmitter();
  child.stdin = new EventEmitter();
  child.stdin.end = vi.fn();
  return child;
};

const loadExecutionService = async ({
  concurrency = "2",
  queueLimit = "2",
  queueTimeout = "30000",
  inputEndError = false,
} = {}) => {
  vi.resetModules();
  vi.stubEnv("PYTHON_EXECUTION_CONCURRENCY", concurrency);
  vi.stubEnv("PYTHON_EXECUTION_QUEUE_LIMIT", queueLimit);
  vi.stubEnv("PYTHON_EXECUTION_QUEUE_TIMEOUT_MS", queueTimeout);

  const runningProcesses = [];
  spawnMock.mockReset();
  spawnMock.mockImplementation((_command, args) => {
    const child = createChildProcess();

    if (args[0] === "run") {
      runningProcesses.push({ args, child, closed: false });
      if (inputEndError && runningProcesses.length === 1) {
        child.stdin.end.mockImplementation(() => {
          throw new Error("stdin write failed");
        });
      }
    } else if (args[0] === "kill") {
      const containerName = args[1];
      const process = runningProcesses.find(
        (runningProcess) =>
          runningProcess.args[runningProcess.args.indexOf("--name") + 1] ===
            containerName && !runningProcess.closed,
      );

      if (process) {
        process.closed = true;
        queueMicrotask(() => process.child.emit("close", 137));
      }
    }

    return child;
  });

  const service = await import("../services/pythonExecution.service.js");
  return { ...service, runningProcesses };
};

const finishProcess = (process, exitCode = 0) => {
  process.closed = true;
  process.child.emit("close", exitCode);
};

const waitForQueueUpdate = () =>
  new Promise((resolve) => setImmediate(resolve));

describe("Python execution queue", () => {
  beforeEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("limits active runs, starts queued runs in FIFO order, and rejects a full queue", async () => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "2",
      queueLimit: "2",
    });

    const first = executePython("first");
    const second = executePython("second");
    const third = executePython("third");
    const fourth = executePython("fourth");
    const fullQueue = await executePython("not-queued");

    expect(fullQueue).toMatchObject({
      success: false,
      type: "QUEUE_FULL",
    });
    await waitForQueueUpdate();
    expect(runningProcesses.map(({ args }) => args.at(-1))).toEqual([
      "first",
      "second",
    ]);

    finishProcess(runningProcesses[0]);
    await first;
    await waitForQueueUpdate();
    expect(runningProcesses.map(({ args }) => args.at(-1))).toEqual([
      "first",
      "second",
      "third",
    ]);

    finishProcess(runningProcesses[1]);
    await second;
    await waitForQueueUpdate();
    expect(runningProcesses[3].args.at(-1)).toBe("fourth");

    finishProcess(runningProcesses[2]);
    finishProcess(runningProcesses[3]);
    await Promise.all([third, fourth]);
  });

  it("rejects a request that waits beyond the configured queue timeout", async () => {
    vi.useFakeTimers();
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
      queueTimeout: "1000",
    });

    const active = executePython("active");
    const waiting = executePython("waiting");
    await Promise.resolve();

    await vi.advanceTimersByTimeAsync(1000);
    await expect(waiting).resolves.toMatchObject({
      success: false,
      type: "QUEUE_TIMEOUT",
    });
    expect(runningProcesses).toHaveLength(1);

    finishProcess(runningProcesses[0]);
    await active;
  });

  it.each([
    ["runtime error", (process) => finishProcess(process, 1)],
    ["system error", (process) => process.child.emit("error", new Error("spawn failed"))],
  ])("releases the slot after a %s", async (_name, failProcess) => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });

    const failed = executePython("will-fail");
    const next = executePython("next");
    await waitForQueueUpdate();

    failProcess(runningProcesses[0]);
    await failed;
    await waitForQueueUpdate();
    expect(runningProcesses).toHaveLength(2);
    expect(runningProcesses[1].args.at(-1)).toBe("next");

    finishProcess(runningProcesses[1]);
    await next;
  });

  it("stops a run after an input error before releasing its slot", async () => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
      inputEndError: true,
    });

    const failed = executePython("input error");
    const next = executePython("next");
    await expect(failed).resolves.toMatchObject({
      success: false,
      type: "SYSTEM_ERROR",
      message: "stdin write failed",
    });
    await waitForQueueUpdate();

    expect(runningProcesses).toHaveLength(2);
    finishProcess(runningProcesses[1]);
    await next;
  });

  it("stops a timed-out run before starting the next queued run", async () => {
    vi.useFakeTimers();
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });

    const timedOut = executePython("slow");
    const next = executePython("next");
    await Promise.resolve();

    await vi.advanceTimersByTimeAsync(5000);
    await expect(timedOut).resolves.toMatchObject({
      success: false,
      type: "TIMEOUT",
    });
    await Promise.resolve();
    expect(runningProcesses).toHaveLength(2);
    expect(runningProcesses[1].args.at(-1)).toBe("next");

    finishProcess(runningProcesses[1]);
    await next;
  });

  it("stops an output-limit run before starting the next queued run", async () => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });

    const outputExceeded = executePython("too much output");
    const next = executePython("next");
    await waitForQueueUpdate();

    runningProcesses[0].child.stdout.emit(
      "data",
      Buffer.alloc(1024 * 1024 + 1),
    );
    await expect(outputExceeded).resolves.toMatchObject({
      success: false,
      type: "OUTPUT_LIMIT",
    });
    await waitForQueueUpdate();
    expect(runningProcesses).toHaveLength(2);

    finishProcess(runningProcesses[1]);
    await next;
  });

  it("removes disconnected waiters and cleans up active runs", async () => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });
    const controller = new AbortController();

    const active = executePython("active");
    const waiting = executePython("waiting", "", {
      signal: controller.signal,
    });
    await waitForQueueUpdate();

    controller.abort();
    await expect(waiting).resolves.toMatchObject({ type: "CANCELLED" });
    expect(runningProcesses).toHaveLength(1);

    finishProcess(runningProcesses[0]);
    await active;
  });

  it("stops a disconnected active run before starting the next queued run", async () => {
    const { executePython, runningProcesses } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });
    const controller = new AbortController();

    const disconnected = executePython("active", "", {
      signal: controller.signal,
    });
    const next = executePython("next");
    await waitForQueueUpdate();

    controller.abort();
    await expect(disconnected).resolves.toMatchObject({ type: "CANCELLED" });
    await waitForQueueUpdate();
    expect(runningProcesses).toHaveLength(2);
    expect(runningProcesses[1].args.at(-1)).toBe("next");

    finishProcess(runningProcesses[1]);
    await next;
  });

  it("rejects queued work during shutdown and waits for active work", async () => {
    const {
      executePython,
      runningProcesses,
      shutdownPythonExecutions,
    } = await loadExecutionService({
      concurrency: "1",
      queueLimit: "1",
    });

    const active = executePython("active");
    const waiting = executePython("waiting");
    await waitForQueueUpdate();

    const shutdown = shutdownPythonExecutions();
    await expect(waiting).resolves.toMatchObject({
      success: false,
      type: "SERVICE_UNAVAILABLE",
    });

    let shutdownFinished = false;
    shutdown.then(() => {
      shutdownFinished = true;
    });
    await Promise.resolve();
    expect(shutdownFinished).toBe(false);

    finishProcess(runningProcesses[0]);
    await Promise.all([active, shutdown]);
    await expect(executePython("after-shutdown")).resolves.toMatchObject({
      type: "SERVICE_UNAVAILABLE",
    });
  });
});
