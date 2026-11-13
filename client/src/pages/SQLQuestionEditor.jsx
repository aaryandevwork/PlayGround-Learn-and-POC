import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import Editor from "@monaco-editor/react";
import { axiosInstance } from "../config/axiosInstance";

const formatSQLValue = (value) => {
  if (typeof value === "string" && /^-?\d+\.\d+$/.test(value)) {
    const number = Number(value);

    if (Number.isFinite(number)) {
      return number.toString();
    }
  }

  return value === null ? "NULL" : String(value ?? "");
};

const SQLQuestionEditor = () => {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");
  const navigate = useNavigate();

  // Question states
  const [question, setQuestion] = useState(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState("");

  // SQL editor states
  const [query, setQuery] = useState("SELECT * FROM employees;");
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [executionError, setExecutionError] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchQuestion = async () => {
      if (!questionId) {
        setQuestion(null);
        setQuestionsError("Question ID is missing.");
        setQuestionsLoading(false);
        return;
      }

      try {
        setQuestionsLoading(true);
        setQuestionsError("");
        setQuestion(null);

        setRows([]);
        setColumns([]);
        setExecutionError("");

        setSubmissionResult(null);
        setSubmissionError("");

        const response = await axiosInstance.get(`/questions/${questionId}`);

        const fetchedQuestion = response.data.data;

        console.log("Fetched SQL Question:", fetchedQuestion);

        if (!fetchedQuestion || fetchedQuestion.type !== "sql") {
          throw new Error("This is not a SQL question.");
        }

        if (!cancelled) {
          setQuestion(fetchedQuestion);

          setQuery(fetchedQuestion.starterCode || "SELECT * FROM employees;");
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

  const runSQL = async () => {
    if (!question) return;

    try {
      setIsRunning(true);
      setExecutionError("");
      setRows([]);
      setColumns([]);
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await axiosInstance.post("/code/sql/run", {
        questionId: question._id,
        query,
      });

      if (!response.data.success) {
        throw new Error(response.data.message || "SQL execution failed.");
      }

      const data = response.data.data;

      setRows(data.rows || []);
      setColumns(data.fields?.map((field) => field.name) || []);
    } catch (error) {
      setRows([]);
      setColumns([]);

      setExecutionError(
        error.response?.data?.message ||
          error.message ||
          "Could not execute SQL query.",
      );
    } finally {
      setIsRunning(false);
    }
  };

  const submitSQL = async () => {
    if (!question) return;

    try {
      setIsSubmitting(true);
      setSubmissionError("");
      setSubmissionResult(null);

      const response = await axiosInstance.post("/code/sql/submit", {
        questionId: question._id,
        query,
      });

      setSubmissionResult(response.data.data);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
          error.message ||
          "Could not submit SQL solution.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">SQL Question Editor</h1>
            <p className="mt-1 text-sm text-slate-400">
              Solve the selected SQL question
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                if (questionId) {
                  navigate(`/submissions?questionId=${questionId}`);
                }
              }}
              disabled={!questionId}
              className="rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600 disabled:opacity-50"
            >
              My Submissions
            </button>

            <button
              onClick={runSQL}
              disabled={isRunning || questionsLoading || !question}
              className="rounded-lg bg-green-700 px-5 py-2 font-medium hover:bg-green-600 disabled:opacity-50"
            >
              {isRunning ? "Running..." : "▶ Run SQL"}
            </button>

            <button
              onClick={submitSQL}
              disabled={isSubmitting || questionsLoading || !question}
              className="px-4 py-2 bg-green-600 text-white rounded-md disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Solution"}
            </button>

            {submissionError && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
                {submissionError}
              </div>
            )}

            {submissionResult && (
              <div className="mt-4 p-4 border rounded-md">
                <h3 className="font-semibold text-lg">
                  {submissionResult.verdict}
                </h3>

                <p className="mt-2">
                  Test Cases Passed: {submissionResult.passedTestCases} /{" "}
                  {submissionResult.totalTestCases}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Question Details */}
        <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-5">
          {questionsLoading ? (
            <p className="text-slate-400">Loading question...</p>
          ) : questionsError ? (
            <div className="text-red-400">
              <h2 className="font-semibold">Could not load question</h2>
              <p className="mt-2 text-sm">{questionsError}</p>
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
                  <h3 className="mb-2 font-semibold">Constraints</h3>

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
                    <span className="text-white">Input: </span>
                    {example.input}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    <span className="text-white">Output: </span>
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

        {/* SQL Editor */}
        <div className="mb-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <span className="text-sm font-medium">SQL Editor</span>
            <span className="text-xs text-slate-400">PostgreSQL</span>
          </div>

          <Editor
            height="450px"
            language="sql"
            theme="vs-dark"
            value={query}
            onChange={(value) => {
              setQuery(value ?? "");
              setRows([]);
              setColumns([]);
              setExecutionError("");
              setSubmissionResult(null);
              setSubmissionError("");
            }}
            options={{
              fontSize: 15,
              minimap: { enabled: false },
              padding: { top: 15 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              readOnly: questionsLoading || !question,
            }}
          />
        </div>

        {/* Query Result */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 px-4 py-3">
            <h2 className="font-semibold">Query Result</h2>
            <p className="mt-1 text-xs text-slate-500">Results from Run SQL</p>
          </div>

          {executionError ? (
            <div className="m-5 rounded-lg border border-red-800 bg-red-950 p-4 text-sm text-red-300">
              <p className="font-semibold">Query Error</p>
              <p className="mt-2">{executionError}</p>
            </div>
          ) : columns.length > 0 ? (
            <div className="overflow-x-auto p-5">
              <div className="overflow-hidden rounded-lg border border-slate-800">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-950">
                    <tr>
                      {columns.map((column) => (
                        <th
                          key={column}
                          className="border-b border-slate-800 px-4 py-3 text-xs uppercase text-slate-400"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {rows.length > 0 ? (
                      rows.map((row, index) => (
                        <tr
                          key={index}
                          className="border-b border-slate-800 last:border-0"
                        >
                          {columns.map((column) => (
                            <td
                              key={column}
                              className="px-4 py-3 text-slate-300"
                            >
                              {formatSQLValue(row[column])}
                            </td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={columns.length}
                          className="px-4 py-6 text-center text-slate-400"
                        >
                          Query executed successfully. No rows returned.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                {rows.length} rows returned
              </p>
            </div>
          ) : (
            <div className="flex min-h-40 items-center justify-center text-sm text-slate-500">
              {isRunning ? "Executing query..." : "Run a query to see results."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SQLQuestionEditor;
