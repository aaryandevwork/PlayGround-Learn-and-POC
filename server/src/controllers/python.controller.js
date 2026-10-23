import { spawn } from "child_process";
import { executePython } from "../services/pythonExecution.service.js";


export const executePythonController =  async (req, res) => {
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
}