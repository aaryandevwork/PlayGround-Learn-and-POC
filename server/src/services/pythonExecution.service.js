import { spawn } from "child_process";

// export const executePython = (code, input = "") => {
//   return new Promise((resolve) => {
//     const python = spawn("docker", [
//       "run",
//       "--rm",
//       "-i",

//       // Network restriction
//       "--network",
//       "none",

//       // Resource limits
//       "--memory",
//       "128m",
//       "--cpus",
//       "0.5",
//       "--pids-limit",
//       "64",

//       // Filesystem restriction
//       "--read-only",

//       // Temporary writable directory
//       "--tmpfs",
//       "/tmp:rw,size=64m",

//       // Python image
//       "python:3.12",
//       "python",
//       "-c",
//       code,
//     ]);

//     let output = "";
//     let errorOutput = "";
//     let timedOut = false;

//     python.stdout.on("data", (data) => {
//       output += data.toString();
//     });

//     python.stderr.on("data", (data) => {
//       errorOutput += data.toString();
//     });

//     python.stdin.write(input);
//     python.stdin.end();

//     const timeout = setTimeout(() => {
//       timedOut = true;
//       python.kill();
//     }, 5000);

//     python.on("close", (exitCode) => {
//       clearTimeout(timeout);

//       if (timedOut) {
//         return resolve({
//           success: false,
//           type: "TIMEOUT",
//           message: "Code execution timed out",
//         });
//       }

//       if (exitCode !== 0) {
//         return resolve({
//           success: false,
//           type: "RUNTIME_ERROR",
//           output: errorOutput,
//         });
//       }

//       resolve({
//         success: true,
//         type: "SUCCESS",
//         output,
//       });
//     });

//     python.on("error", (error) => {
//       clearTimeout(timeout);

//       resolve({
//         success: false,
//         type: "SYSTEM_ERROR",
//         message: error.message,
//       });
//     });
//   });
// };


import { randomUUID } from "crypto";

const TIMEOUT_MS = 5000;
const MAX_OUTPUT_BYTES = 1024 * 1024; // 1 MB

export const executePython = (code, input = "") => {
  return new Promise((resolve) => {
    const containerName = `python-run-${randomUUID()}`;

    let output = "";
    let errorOutput = "";
    let timedOut = false;
    let outputExceeded = false;
    let settled = false;
    let outputBytes = 0;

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
      // Stop the actual container, not just the Docker CLI.
      const killer = spawn("docker", ["kill", containerName]);
      killer.on("error", () => {});
    };

    const timeout = setTimeout(() => {
      timedOut = true;
      stopContainer();
    }, TIMEOUT_MS);

    const collectOutput = (data) => {
      if (settled || outputExceeded) return;

      const chunk = data.toString();
      const bytes = Buffer.byteLength(chunk);

      if (outputBytes + bytes > MAX_OUTPUT_BYTES) {
        outputExceeded = true;
        stopContainer();
        return;
      }

      outputBytes += bytes;
      output += chunk;
    };

    python.stdout.on("data", collectOutput);

    python.stderr.on("data", (data) => {
      if (settled || outputExceeded) return;

      const chunk = data.toString();
      const bytes = Buffer.byteLength(chunk);

      if (outputBytes + bytes > MAX_OUTPUT_BYTES) {
        outputExceeded = true;
        stopContainer();
        return;
      }

      outputBytes += bytes;
      errorOutput += chunk;
    });

    python.stdin.on("error", () => {
      // The process may exit before all input is written.
    });

    python.on("error", (error) => {
      clearTimeout(timeout);
      settled = true;

      resolve({
        success: false,
        type: "SYSTEM_ERROR",
        message: error.message,
      });
    });

    python.on("close", (exitCode) => {
      clearTimeout(timeout);

      if (settled) return;
      settled = true;

      if (timedOut) {
        return resolve({
          success: false,
          type: "TIMEOUT",
          message: "Code execution timed out",
        });
      }

      if (outputExceeded) {
        return resolve({
          success: false,
          type: "OUTPUT_LIMIT",
          message: "Output exceeded the 1 MB limit",
        });
      }

      if (exitCode !== 0) {
        return resolve({
          success: false,
          type: "RUNTIME_ERROR",
          output: errorOutput.slice(0, 5000),
        });
      }

      return resolve({
        success: true,
        type: "SUCCESS",
        output,
      });
    });

    python.stdin.end(input);
  });
};
