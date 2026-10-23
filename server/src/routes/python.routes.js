import { Router } from "express";

import { spawn } from "child_process";
import { executePython } from "../services/pythonExecution.service.js";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Running fine",
  });
});

//basic starting all things inside this
// router.post("/python", (req, res) => {
//   const { code, input = "" } = req.body;

//   if (!code) {
//     return res.status(400).json({
//       success: false,
//       message: "Python code is required",
//     });
//   }

//   // const python = spawn("python", ["-c", code]);

//  const python = spawn("docker", [
//   "run",
//   "--rm",
//   "-i",
//   "--network",
//   "none",
//   "--memory",
//   "128m",
//   "--cpus",
//   "0.5",
//   "--pids-limit",
//   "64",
//   "python:3.12",
//   "python",
//   "-c",
//   code,
// ]);

//   let output = "";
//   let errorOutput = "";

//   let timedOut = false;

//   // stdout
//   python.stdout.on("data", (data) => {
//     output += data.toString();
//   });

//   // stderr
//   python.stderr.on("data", (data) => {
//     errorOutput += data.toString();
//   });

//   // input
//   python.stdin.write(input);
//   python.stdin.end();

//   // Timeout
//   const timeout = setTimeout(() => {
//     timedOut = true;

//     python.kill();
//   }, 5000);

//   // Process finished
//   python.on("close", (exitCode) => {
//     clearTimeout(timeout);

//     if (timedOut) {
//       return res.status(408).json({
//         success: false,
//         message: "Code execution timed out",
//       });
//     }

//     if (exitCode !== 0) {
//       return res.status(400).json({
//         success: false,
//         output: errorOutput,
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       output,
//     });
//   });
// });

//saperated wala
router.post("/python", async (req, res) => {
  const { code, input = "" } = req.body;

  if (!code) {
    return res.status(400).json({
      success: false,
      message: "Python code is required",
    });
  }

  const result = await executePython(code, input);

  if (!result.success) {
    return res.status(400).json(result);
  }

  return res.status(200).json(result);
});


export default router;
