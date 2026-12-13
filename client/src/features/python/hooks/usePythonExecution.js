import { useState } from "react";
import {
  executePythonCode,
  submitPythonSolution,
} from "../api/python.api";

const usePythonExecution = () => {
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  const runCode = async (code, input) => {
    try {
      setIsRunning(true);
      setOutput("Running...");
      setSubmissionResult(null);
      setSubmissionError("");

      const data = await executePythonCode(code, input);
      setOutput(data.output ?? "");
    } catch (error) {
      const data = error.response?.data;

      setOutput(
        data?.output ||
          data?.message ||
          error.message ||
          "Could not execute code."
      );
    } finally {
      setIsRunning(false);
    }
  };

  const submitSolution = async (questionId, code) => {
    if (!questionId) {
      setSubmissionError("Question is not loaded.");
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionResult(null);
      setSubmissionError("");

      const data = await submitPythonSolution(questionId, code);

      if (!data.success) {
        setSubmissionError(
          data.message || "Submission could not be evaluated."
        );
        return;
      }

      setSubmissionResult(data);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
          error.message ||
          "Could not submit solution."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearSubmission = () => {
    setSubmissionResult(null);
    setSubmissionError("");
  };

  const clearOutput = () => {
  setOutput("");
};

  return {
    output,
    isRunning,
    isSubmitting,
    submissionResult,
    submissionError,
    runCode,
    submitSolution,
    clearSubmission,
    clearOutput,
  };
};

export default usePythonExecution;