import mongoose from "mongoose";
import Question from "../models/question.model.js";
import { executePython } from "../services/pythonExecution.service.js";
import Submission from "../models/submission.model.js";
import { calculateSubmissionScore } from "../utils/submissionScoring.js";
import { getNextSubmissionNumber } from "../utils/numberGenerator.js";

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

    // Authentication middleware must populate req.user.
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // 2. Fetch published question and hidden test cases
    const question = await Question.findOne({
      _id: questionId,
      type: "python",
      isPublished: true,
    }).select("+points");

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
    let verdict = "ACCEPTED";

    const normalizeOutput = (value) =>
      String(value).replace(/\r\n/g, "\n").trim();

    // 3. Evaluate code against hidden test cases
    for (const testCase of testCases) {
      const result = await executePython(code, testCase.input ?? "");

      // Infrastructure failure is not a student verdict.
      if (result.type === "SYSTEM_ERROR") {
        return res.status(500).json({
          success: false,
          message: "Code execution service failed",
        });
      }

      if (result.type === "TIMEOUT") {
        verdict = "TIME_LIMIT_EXCEEDED";
        break;
      }

      if (!result.success) {
        verdict = "RUNTIME_ERROR";
        break;
      }

      const actualOutput = normalizeOutput(result.output ?? "");
      const expectedOutput = normalizeOutput(testCase.expectedOutput ?? "");

      if (actualOutput !== expectedOutput) {
        verdict = "WRONG_ANSWER";
        break;
      }

      passedTestCases++;
    }

    const { attemptNumber, pointsAwarded } = await calculateSubmissionScore({
      userId,
      questionId: question._id,
      verdict,
      questionPoints: question.points,
    });

    // 4. Generate global submission number
    const submissionNumber = await getNextSubmissionNumber();

    // 5. Save submission in MongoDB
    const submission = await Submission.create({
      submissionNumber,
      user: userId,
      question: question._id,
      language: "python",
      code,
      verdict,
      passedTestCases,
      totalTestCases: testCases.length,
      attemptNumber,
      pointsAwarded,
    });

    // 6. Return verdict without exposing hidden test cases
    return res.status(200).json({
      success: true,
      submissionId: submission._id,
      submissionNumber: submission.submissionNumber,
      verdict,
      totalTestCases: testCases.length,
      passedTestCases,
      attemptNumber,
      pointsAwarded,
    });
  } catch (error) {
    console.error("Python submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate or save submission",
    });
  }
};
