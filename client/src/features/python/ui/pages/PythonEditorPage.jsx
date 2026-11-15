import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import Editor from "@monaco-editor/react";
import { axiosInstance } from "../../../../config/axiosInstance";

const PythonEditorPage = () => {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState("");

  const [code, setCode] = useState(`a = int(input())
b = int(input())

print(a + b)`);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  // Fetch only the question received from QuestionDetailsPage
  useEffect(() => {
    let cancelled = false;

    const fetchQuestion = async () => {
      if (!questionId) {
        setQuestion(null);
        setQuestionsError("");
        setQuestionsLoading(false);
        setCode(`a = int(input())
b = int(input())

print(a + b)`);

        setInput("10\n20");
        return;
      }

      try {
        setQuestionsLoading(true);
        setQuestionsError("");
        setQuestion(null);
        setOutput("");
        setSubmissionResult(null);
        setSubmissionError("");

        const response = await axiosInstance.get(`/questions/${questionId}`);

        const fetchedQuestion = response.data.data;

        if (!fetchedQuestion || fetchedQuestion.type !== "python") {
          throw new Error("This is not a Python question.");
        }

        if (!cancelled) {
          setQuestion(fetchedQuestion);
          setCode(fetchedQuestion.starterCode || "");
          setInput("");
        }
      } catch (error) {
        if (!cancelled) {
          setQuestion(null);
          setQuestionsError(
            error.response?.data?.message ||
              error.message ||
              "Failed to load question.",
          );
        }
      } finally {
        if (!cancelled) {
          setQuestionsLoading(false);
        }
      }
    };

    fetchQuestion();

    return () => {
      cancelled = true;
    };
  }, [questionId]);

  // Run code using custom input
  const runCode = async () => {
    // if (!question) return;

    try {
      setIsRunning(true);
      setOutput("Running...");
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await axiosInstance.post("/code/python", {
        code,
        input,
      });

      setOutput(response.data.output ?? "");
    } catch (error) {
      const data = error.response?.data;

      setOutput(
        data?.output ||
          data?.message ||
          error.message ||
          "Could not execute code.",
      );
    } finally {
      setIsRunning(false);
    }
  };

  // Submit code against this question's hidden test cases
  const submitSolution = async () => {
    if (!question) {
      setSubmissionError("Question is not loaded.");
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await axiosInstance.post("/code/python/submit", {
        questionId: question._id,
        code,
      });

      const data = response.data;

      if (!data.success) {
        setSubmissionError(
          data.message || "Submission could not be evaluated.",
        );
        return;
      }

      setSubmissionResult(data);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
          error.message ||
          "Could not submit solution.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const verdictStyles = {
    ACCEPTED: "border-green-700 bg-green-950 text-green-400",
    WRONG_ANSWER: "border-red-700 bg-red-950 text-red-400",
    RUNTIME_ERROR: "border-orange-700 bg-orange-950 text-orange-400",
    TIME_LIMIT_EXCEEDED: "border-yellow-700 bg-yellow-950 text-yellow-400",
  };

  const verdictLabels = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  };

  const isBusy = isRunning || isSubmitting;

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      {/* Header */}
      <div className="mx-auto mb-6 max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold">Python Playground</h1>
            <p className="mt-1 text-sm text-slate-400">
              Solve the selected Python question
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
             className="rounded-lg bg-green-700 px-5 py-2.5 font-medium hover:bg-green-600 disabled:cursor-not-allowed disabled:bg-slate-700"
              onClick={() => {
                if (questionId) {
                  navigate(`/submissions?questionId=${questionId}`);
                }
              }}
              disabled={!questionId}
            >
              My Submissions
            </button>
            <button
              onClick={runCode}
              disabled={isBusy || questionsLoading}
              className="rounded-lg bg-green-700 px-5 py-2.5 font-medium hover:bg-green-600 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              {isRunning ? "Running..." : "▶ Run Code"}
            </button>

            <button
              onClick={submitSolution}
              disabled={isBusy || questionsLoading || !question}
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              {isSubmitting ? "Submitting..." : "✓ Submit Solution"}
            </button>
          </div>
        </div>
      </div>

      {/* Question details */}
      <div className="mx-auto mb-6 max-w-7xl rounded-xl border border-slate-800 bg-slate-900 p-5">
        {questionsLoading ? (
          <p className="text-sm text-slate-400">Loading question...</p>
        ) : questionsError ? (
          <div className="text-sm text-red-400">
            <h2 className="font-semibold">Could not load question</h2>
            <p className="mt-2">{questionsError}</p>
          </div>
        ) : question ? (
          <>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">{question.title}</h2>

              <span className="rounded bg-slate-800 px-2 py-1 text-xs text-green-400">
                {question.difficulty}
              </span>
            </div>

            <p className="whitespace-pre-wrap text-sm text-slate-300">
              {question.description}
            </p>

            {question.constraints?.length > 0 && (
              <div className="mt-4">
                <h3 className="mb-2 text-sm font-semibold">Constraints</h3>

                <ul className="list-inside list-disc space-y-1 text-sm text-slate-400">
                  {question.constraints.map((constraint, index) => (
                    <li key={index}>{constraint}</li>
                  ))}
                </ul>
              </div>
            )}

            {question.examples?.map((example, index) => (
              <div
                key={index}
                className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4"
              >
                <h3 className="mb-2 text-sm font-semibold">
                  Example {index + 1}
                </h3>

                <p className="text-sm text-slate-400">
                  <span className="text-slate-200">Input: </span>
                  {example.input}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  <span className="text-slate-200">Output: </span>
                  {example.output}
                </p>

                {example.explanation && (
                  <p className="mt-2 text-sm text-slate-400">
                    {example.explanation}
                  </p>
                )}
              </div>
            ))}
          </>
        ) : null}
      </div>

      {/* Editor and execution panels */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Monaco Editor */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <span className="text-sm font-medium">Code Editor</span>
            <span className="text-xs text-slate-400">Python 3</span>
          </div>

          <Editor
            height="600px"
            language="python"
            theme="vs-dark"
            value={code}
            onChange={(value) => {
              setCode(value ?? "");
              setSubmissionResult(null);
              setSubmissionError("");
            }}
            options={{
              fontSize: 15,
              minimap: { enabled: false },
              padding: { top: 15 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              readOnly: questionsLoading,
            }}
          />
        </div>

        {/* Input and output */}
        <div className="flex flex-col gap-5">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="border-b border-slate-800 px-4 py-3">
              <h2 className="text-sm font-semibold">Custom Input</h2>
              <p className="mt-1 text-xs text-slate-500">
                Used by Run Code, not Submit Solution
              </p>
            </div>

            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Enter input..."
              disabled={!question}
              className="h-40 w-full resize-none bg-slate-950 p-4 font-mono text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div className="flex-1 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
            <div className="border-b border-slate-800 px-4 py-3">
              <h2 className="text-sm font-semibold">Output</h2>
              <p className="mt-1 text-xs text-slate-500">
                Output from Run Code
              </p>
            </div>

            <pre className="min-h-40 overflow-auto whitespace-pre-wrap bg-slate-950 p-4 font-mono text-sm text-slate-300">
              {output || "No output yet..."}
            </pre>
          </div>
        </div>
      </div>

      {/* Submission verdict */}
      {(submissionResult || submissionError) && (
        <div className="mx-auto mt-6 max-w-7xl">
          {submissionError ? (
            <div className="rounded-xl border border-red-800 bg-red-950 p-5 text-red-300">
              <h2 className="font-semibold">Submission Failed</h2>
              <p className="mt-2 text-sm">{submissionError}</p>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-5 ${
                verdictStyles[submissionResult.verdict] ||
                "border-slate-700 bg-slate-900 text-slate-200"
              }`}
            >
              <h2 className="text-xl font-bold">
                {verdictLabels[submissionResult.verdict] ||
                  submissionResult.verdict}
              </h2>

              <p className="mt-2 text-sm">
                Test cases passed:{" "}
                <strong>
                  {submissionResult.passedTestCases ?? 0} /{" "}
                  {submissionResult.totalTestCases ?? 0}
                </strong>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PythonEditorPage;
