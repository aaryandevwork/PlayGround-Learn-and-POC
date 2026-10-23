import { spawn } from "child_process";

export const executePython = (code, input = "") => {
  return new Promise((resolve) => {
    const python = spawn("docker", [
      "run",
      "--rm",
      "-i",

      // Network restriction
      "--network",
      "none",

      // Resource limits
      "--memory",
      "128m",
      "--cpus",
      "0.5",
      "--pids-limit",
      "64",

      // Filesystem restriction
      "--read-only",

      // Temporary writable directory
      "--tmpfs",
      "/tmp:rw,size=64m",

      // Python image
      "python:3.12",
      "python",
      "-c",
      code,
    ]);

    let output = "";
    let errorOutput = "";
    let timedOut = false;

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    python.stdin.write(input);
    python.stdin.end();

    const timeout = setTimeout(() => {
      timedOut = true;
      python.kill();
    }, 5000);

    python.on("close", (exitCode) => {
      clearTimeout(timeout);

      if (timedOut) {
        return resolve({
          success: false,
          type: "TIMEOUT",
          message: "Code execution timed out",
        });
      }

      if (exitCode !== 0) {
        return resolve({
          success: false,
          type: "RUNTIME_ERROR",
          output: errorOutput,
        });
      }

      resolve({
        success: true,
        type: "SUCCESS",
        output,
      });
    });

    python.on("error", (error) => {
      clearTimeout(timeout);

      resolve({
        success: false,
        type: "SYSTEM_ERROR",
        message: error.message,
      });
    });
  });
};
