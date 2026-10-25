import mongoose from "mongoose";
import Question from "../models/question.model.js";
import { executePython } from "../services/pythonExecution.service.js";

// Existing: Run Code
export const executePythonController = async (req, res) => {
  try {
    const { code, input = "" } = req.body;

    if (typeof code !== "string" || !code.trim()) {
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
  } catch (error) {
    console.error("Python execution error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to execute Python code",
    });
  }
};

// New: Submit Solution
export const submitPythonController = async (req, res) => {
  try {
    const { questionId, code } = req.body;

    // 1. Validate request
    if (!mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Valid questionId is required",
      });
    }

    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Python code is required",
      });
    }

    // 2. Fetch the published Python question and hidden test cases
    const question = await Question.findOne({
      _id: questionId,
      type: "python",
      isPublished: true,
    }).select("+testCases");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Python question not found",
      });
    }

    const testCases = question.testCases;

    if (!testCases || testCases.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No test cases configured for this question",
      });
    }

    let passedTestCases = 0;

    // 3. Run test cases one by one
    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];

      const result = await executePython(code, testCase.input ?? "");

      // Infrastructure/system failure is not a user verdict
      if (result.type === "SYSTEM_ERROR") {
        return res.status(500).json({
          success: false,
          message: "Code execution service failed",
        });
      }

      // 4. Handle timeout
      if (result.type === "TIMEOUT") {
        return res.status(200).json({
          success: true,
          verdict: "TIME_LIMIT_EXCEEDED",
          totalTestCases: testCases.length,
          passedTestCases,
        });
      }

      // 5. Handle runtime errors
      if (!result.success) {
        console.error("Runtime error on test case:", i + 1);
        console.error("Execution result:", result);

        return res.status(200).json({
          success: true,
          verdict: "RUNTIME_ERROR",
          totalTestCases: testCases.length,
          passedTestCases,
          debug: {
            testCaseNumber: i + 1,
            error: result.output || result.message,
          },
        });
      }

      // 6. Compare actual output with expected output
      const normalizeOutput = (value) =>
        String(value).replace(/\r\n/g, "\n").trim();

      const actualOutput = normalizeOutput(result.output ?? "");
      const expectedOutput = normalizeOutput(testCase.expectedOutput ?? "");

      if (actualOutput !== expectedOutput) {
        return res.status(200).json({
          success: true,
          verdict: "WRONG_ANSWER",
          totalTestCases: testCases.length,
          passedTestCases,
        });
      }

      passedTestCases++;
    }

    // 7. All test cases passed
    return res.status(200).json({
      success: true,
      verdict: "ACCEPTED",
      totalTestCases: testCases.length,
      passedTestCases,
    });
  } catch (error) {
    console.error("Python submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate submission",
    });
  }
};
