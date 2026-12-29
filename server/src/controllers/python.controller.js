import mongoose from "mongoose";
import Question from "../models/question.model.js";
import { executePython } from "../services/pythonExecution.service.js";
import Submission from "../models/submission.model.js";
import { calculateSubmissionScore } from "../utils/submissionScoring.js";
import { getNextSubmissionNumber } from "../utils/numberGenerator.js";

const capacityFailureTypes = new Set([
  "QUEUE_FULL",
  "QUEUE_TIMEOUT",
  "SERVICE_UNAVAILABLE",
]);

const createClientAbortSignal = (req, res) => {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const abortIfResponseClosed = () => {
    if (!res.writableEnded) abort();
  };

  req.once("aborted", abort);
  res.once("close", abortIfResponseClosed);

  if (req.aborted || res.destroyed) abort();

  return {
    signal: controller.signal,
    cleanup: () => {
      req.removeListener("aborted", abort);
      res.removeListener("close", abortIfResponseClosed);
    },
  };
};

const getExecutionStatusCode = (result) => {
  if (capacityFailureTypes.has(result.type)) return 503;
  return result.success ? 200 : 400;
};

// Existing: Run Code
export const executePythonController = async (req, res) => {
  const client = createClientAbortSignal(req, res);

  try {
    const { code, input = "" } = req.body;

    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({
        success: false,
        message: "Python code is required",
      });
    }

    const result = await executePython(code, input, { signal: client.signal });

    if (client.signal.aborted || res.destroyed) return;

    return res.status(getExecutionStatusCode(result)).json(result);
  } catch (error) {
    console.error("Python execution error:", error);

    if (client.signal.aborted || res.destroyed) return;

    return res.status(500).json({
      success: false,
      message: "Failed to execute Python code",
    });
  } finally {
    client.cleanup();
  }
};

// New: Submit Solution
export const submitPythonController = async (req, res) => {
  const client = createClientAbortSignal(req, res);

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
      const result = await executePython(code, testCase.input ?? "", {
        signal: client.signal,
      });

      if (client.signal.aborted || res.destroyed) return;

      if (capacityFailureTypes.has(result.type)) {
        return res.status(503).json(result);
      }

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

    if (client.signal.aborted || res.destroyed) return;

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

    if (client.signal.aborted || res.destroyed) return;

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate or save submission",
    });
  } finally {
    client.cleanup();
  }
};
