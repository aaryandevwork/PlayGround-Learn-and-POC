import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import Editor from "@monaco-editor/react";
import { axiosInstance } from "../../../../config/axiosInstance";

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

  const [activeTab, setActiveTab] = useState("description");

  // Database schema states
  const [schema, setSchema] = useState([]);
  const [schemaLoading, setSchemaLoading] = useState(false);
  const [schemaError, setSchemaError] = useState("");
  const [schemaFetched, setSchemaFetched] = useState(false);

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

        // Reset database schema states
        setSchema([]);
        setSchemaError("");
        setSchemaFetched(false);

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

  useEffect(() => {
    let cancelled = false;

    const fetchSchema = async () => {
      if (activeTab !== "schema" || !question?._id || schemaFetched) {
        return;
      }

      try {
        setSchemaLoading(true);
        setSchemaError("");

        const response = await axiosInstance.get(
          `/code/sql/${question._id}/schema`,
        );

        if (!response.data.success) {
          throw new Error(
            response.data.message || "Failed to fetch database schema.",
          );
        }

        if (!cancelled) {
          setSchema(response.data.data.tables || []);
          setSchemaFetched(true);
        }
      } catch (error) {
        if (!cancelled) {
          setSchemaError(
            error.response?.data?.message ||
            error.message ||
            "Failed to load database schema.",
          );
        }
      } finally {
        if (!cancelled) {
          setSchemaLoading(false);
        }
      }
    };

    fetchSchema();

    return () => {
      cancelled = true;
    };
  }, [activeTab, question?._id, schemaFetched]);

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
    <div className="min-h-screen bg-[#F5F6FA] p-3 text-slate-800 md:p-5">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-900">PlayGround</h1>
            <p className="text-xs text-slate-500">SQL Practice Environment</p>
          </div>

          <nav className="hidden md:flex items-center gap-7">
        
            <button
              onClick={() => navigate("/student/")}
              className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-[#4338ca]"
                
            >
              Features
            </button>
            <button
              onClick={() => navigate("/student/questions")}
              className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-[#4338ca]"
            >
              Problems
            </button>
            <button
              onClick={() => navigate("/student/python")}
              className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-[#4338ca]"
            >
              Python-IDE
            </button>
            <button
              onClick={() => navigate("/student/sql/question")}
              className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-[#4338ca]"
            >
              SQL-IDE
            </button>
            <button
              onClick={() => navigate("/student/dashboard")}
              className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none 'text-slate-600 hover:text-[#4338ca]"
      
            >
              dashboard
            </button>
          </nav>

          <button
            onClick={() => {
              if (questionId) {
                navigate(`/student/submissions?questionId=${questionId}`);
              }
            }}
            disabled={!questionId}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            My Submissions
          </button>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[40%_60%]">
          {/* LEFT PANEL */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {/* Question Header */}
            <div className="border-b border-slate-200 p-5">
              {questionsLoading ? (
                <p className="text-sm text-slate-500">Loading question...</p>
              ) : questionsError ? (
                <div className="text-red-600">
                  <h2 className="font-semibold">Could not load question</h2>
                  <p className="mt-2 text-sm">{questionsError}</p>
                </div>
              ) : question ? (
                <>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-600">
                      SQL TRACK
                    </span>

                    <span className="rounded bg-red-50 px-2 py-1 text-xs font-semibold uppercase text-red-600">
                      {question.difficulty}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">
                    {question.title}
                  </h2>

                  <p className="mt-2 text-xs text-slate-500">
                    Solve this SQL problem using PostgreSQL.
                  </p>
                </>
              ) : null}
            </div>

            {/* Tabs */}
            <div className="flex gap-6 overflow-x-auto border-b border-slate-200 px-5">
              {["description", "schema"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 py-3 text-sm font-semibold capitalize transition ${activeTab === tab
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                >
                  {tab === "description" ? "Description" : "Database Schema"}
                </button>
              ))}
            </div>

            {/* Left Panel Content */}
            <div className="max-h-[calc(100vh-220px)] min-h-[450px] overflow-y-auto p-5">
              {activeTab === "description" ? (
                question ? (
                  <>
                    {/* Description */}
                    <div className="mb-6 rounded-lg border border-indigo-100 bg-[#F1F2FF] p-4">
                      <h3 className="mb-3 flex items-center gap-2 font-semibold text-indigo-700">
                        <span>▣</span>
                        Problem Description
                      </h3>

                      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                        {question.description}
                      </p>
                    </div>

                    {/* Constraints */}
                    {question.constraints?.length > 0 && (
                      <div className="mb-6">
                        <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                          <span className="text-indigo-600">☷</span>
                          Constraints
                        </h3>

                        <ul className="space-y-2">
                          {question.constraints.map((constraint, index) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm text-slate-600"
                            >
                              <span className="text-indigo-500">•</span>
                              {constraint}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Examples */}
                    {question.examples?.length > 0 && (
                      <div>
                        <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
                          <span className="text-indigo-600">▤</span>
                          Examples
                        </h3>

                        {question.examples.map((example, index) => (
                          <div
                            key={index}
                            className="mb-4 rounded-lg border border-slate-200 bg-[#F8F9FF] p-4"
                          >
                            <h4 className="mb-3 text-sm font-semibold text-indigo-600">
                              Example {index + 1}
                            </h4>

                            <div className="mb-3">
                              <span className="text-sm font-semibold text-slate-700">
                                Input:
                              </span>

                              <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-700">
                                {example.input}
                              </pre>
                            </div>

                            <div>
                              <span className="text-sm font-semibold text-slate-700">
                                Output:
                              </span>

                              <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-3 text-sm text-slate-700">
                                {example.output}
                              </pre>
                            </div>

                            {example.explanation && (
                              <p className="mt-3 text-sm leading-6 text-slate-500">
                                {example.explanation}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    Question details are not available.
                  </p>
                )
              ) : schemaLoading ? (
                <div className="flex items-center justify-center py-10 text-slate-500">
                  Loading database schema...
                </div>
              ) : schemaError ? (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  {schemaError}
                </div>
              ) : schema.length > 0 ? (
                <div className="space-y-4">
                  {schema.map((table) => (
                    <div
                      key={table.name}
                      className="overflow-hidden rounded-lg border border-slate-200"
                    >
                      <div className="flex items-center justify-between bg-[#F8F9FF] px-4 py-3">
                        <h3 className="font-semibold text-slate-800">
                          {table.name}
                        </h3>

                        <span className="text-xs text-slate-500">
                          {table.columns.length} columns
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {table.columns.map((column) => (
                          <div key={column.name} className="px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <p className="text-sm font-medium text-slate-800">
                                  {column.name}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                  {column.type}
                                  {column.maxLength
                                    ? `(${column.maxLength})`
                                    : ""}
                                </p>
                              </div>

                              <div className="flex flex-wrap gap-1">
                                {column.isPrimaryKey && (
                                  <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                                    PK
                                  </span>
                                )}

                                {column.isForeignKey && (
                                  <span className="rounded bg-purple-100 px-2 py-1 text-xs text-purple-700">
                                    FK
                                  </span>
                                )}

                                {!column.isNullable && (
                                  <span className="rounded bg-orange-100 px-2 py-1 text-xs text-orange-700">
                                    NOT NULL
                                  </span>
                                )}
                              </div>
                            </div>

                            {column.references?.length > 0 && (
                              <p className="mt-2 text-xs text-slate-500">
                                References:{" "}
                                {column.references
                                  .map((ref) => `${ref.table}.${ref.column}`)
                                  .join(", ")}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-10 text-center text-sm text-slate-500">
                  No tables found in this database.
                </div>
              )}
            </div>
          </section>

          {/* RIGHT PANEL */}
          <section className="flex min-w-0 flex-col gap-4">
            {/* SQL EDITOR */}
            <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#0D1117] shadow-sm">
              {/* Editor Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-[#161B22] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400">▤</span>

                  <span className="text-sm font-semibold text-slate-100">
                    PostgreSQL
                  </span>

                  <span className="rounded bg-slate-700 px-2 py-1 text-xs text-slate-300">
                    SQL
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={runSQL}
                    disabled={isRunning || questionsLoading || !question}
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isRunning ? "Running..." : "▶ Run"}
                  </button>

                  <button
                    onClick={submitSQL}
                    disabled={isSubmitting || questionsLoading || !question}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </div>

              {/* Monaco Editor */}
              <div className="py-2">
                <Editor
                  height="480px"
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
            </div>

            {/* SUBMISSION RESULT */}
            {(submissionResult || submissionError) && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                {submissionError ? (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    {submissionError}
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold text-slate-800">
                        Submission Result
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${submissionResult.verdict === "ACCEPTED"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                          }`}
                      >
                        {submissionResult.verdict}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">
                      Test Cases Passed:{" "}
                      <span className="font-semibold text-slate-900">
                        {submissionResult.passedTestCases} /{" "}
                        {submissionResult.totalTestCases}
                      </span>
                    </p>
                  </>
                )}
              </div>
            )}

            {/* QUERY RESULT */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* Result Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    Query Results
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Output from Run SQL
                  </p>
                </div>

                {columns.length > 0 && !executionError && (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {rows.length} Rows
                  </span>
                )}
              </div>

              {/* Query Error */}
              {executionError ? (
                <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  <p className="font-semibold">Query Error</p>

                  <p className="mt-2">{executionError}</p>
                </div>
              ) : columns.length > 0 ? (
                /* Result Table */
                <div className="overflow-x-auto p-4">
                  <div className="overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F1F2FF]">
                        <tr>
                          {columns.map((column) => (
                            <th
                              key={column}
                              className="border-b border-indigo-100 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-indigo-700"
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
                              className="border-b border-slate-100 last:border-0 hover:bg-indigo-50/50"
                            >
                              {columns.map((column) => (
                                <td
                                  key={column}
                                  className="px-4 py-3 text-slate-700"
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
                              className="px-4 py-8 text-center text-slate-500"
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
                <div className="flex min-h-36 items-center justify-center text-sm text-slate-400">
                  {isRunning
                    ? "Executing query..."
                    : "Run a query to see results."}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SQLQuestionEditor;
