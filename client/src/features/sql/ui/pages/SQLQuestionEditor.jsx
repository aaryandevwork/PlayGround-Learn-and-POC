import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import Editor from "@monaco-editor/react";
import { axiosInstance } from "../../../../config/axiosInstance";

const formatSQLValue = (value) => {
  if (typeof value === "string" && /^-?\d+\.\d+$/.test(value)) {
    const number = Number(value);
    if (Number.isFinite(number)) return number.toString();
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

  // Schema states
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
            error.response?.data?.message || error.message || "Failed to load question."
          );
        }
      } finally {
        if (!cancelled) setQuestionsLoading(false);
      }
    };

    fetchQuestion();
    return () => { cancelled = true; };
  }, [questionId]);

  useEffect(() => {
    let cancelled = false;

    const fetchSchema = async () => {
      if (activeTab !== "schema" || !question?._id || schemaFetched) return;

      try {
        setSchemaLoading(true);
        setSchemaError("");

        const response = await axiosInstance.get(`/code/sql/${question._id}/schema`);

        if (!response.data.success) {
          throw new Error(response.data.message || "Failed to fetch database schema.");
        }

        if (!cancelled) {
          setSchema(response.data.data.tables || []);
          setSchemaFetched(true);
        }
      } catch (error) {
        if (!cancelled) {
          setSchemaError(
            error.response?.data?.message || error.message || "Failed to load database schema."
          );
        }
      } finally {
        if (!cancelled) setSchemaLoading(false);
      }
    };

    fetchSchema();
    return () => { cancelled = true; };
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
        error.response?.data?.message || error.message || "Could not execute SQL query."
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
        error.response?.data?.message || error.message || "Could not submit SQL solution."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen p-3 md:p-5"
      style={{ background: "var(--bg-app)", color: "var(--text-primary)" }}
    >
      <div className="mx-auto max-w-[1600px]">

        {/* ── Header ──────────────────────────────────────────────── */}
        <header
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-3"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div>
            <h1 className="text-xl font-bold">PlayGround</h1>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              SQL Practice Environment
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: "Features", to: "/student/" },
              { label: "Problems", to: "/student/questions" },
              { label: "Python IDE", to: "/student/python" },
              { label: "SQL IDE", to: "/student/sql/question" },
              { label: "Dashboard", to: "/student/dashboard" },
            ].map(({ label, to }) => (
              <button
                key={label}
                onClick={() => navigate(to)}
                className="text-sm font-medium cursor-pointer transition-colors bg-transparent border-none"
                style={{ color: "var(--text-secondary)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              >
                {label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => {
              if (questionId) navigate(`/student/submissions?questionId=${questionId}`);
            }}
            disabled={!questionId}
            className="rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-50 cursor-pointer"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-default)",
              color: "var(--text-primary)",
            }}
            onMouseEnter={(e) => {
              if (!e.currentTarget.disabled)
                e.currentTarget.style.background = "var(--bg-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--bg-surface)";
            }}
          >
            My Submissions
          </button>
        </header>

        {/* ── Main Layout ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[40%_60%]">

          {/* LEFT PANEL */}
          <section
            className="overflow-hidden rounded-xl"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-default)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {/* Question Header */}
            <div
              className="p-5"
              style={{ borderBottom: "1px solid var(--border-default)" }}
            >
              {questionsLoading ? (
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Loading question...
                </p>
              ) : questionsError ? (
                <div style={{ color: "var(--color-danger)" }}>
                  <h2 className="font-semibold">Could not load question</h2>
                  <p className="mt-2 text-sm">{questionsError}</p>
                </div>
              ) : question ? (
                <>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className="rounded px-2 py-1 text-xs font-semibold"
                      style={{
                        background: "var(--bg-muted)",
                        color: "var(--color-primary)",
                      }}
                    >
                      SQL TRACK
                    </span>
                    <span
                      className="rounded px-2 py-1 text-xs font-semibold uppercase"
                      style={{
                        background: "color-mix(in srgb, var(--color-warning) 15%, transparent)",
                        color: "var(--color-warning)",
                      }}
                    >
                      {question.difficulty}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold">{question.title}</h2>
                  <p className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
                    Solve this SQL problem using PostgreSQL.
                  </p>
                </>
              ) : null}
            </div>

            {/* Tabs */}
            <div
              className="flex gap-6 overflow-x-auto px-5"
              style={{ borderBottom: "1px solid var(--border-default)" }}
            >
              {["description", "schema"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="whitespace-nowrap border-b-2 py-3 text-sm font-semibold capitalize transition cursor-pointer"
                  style={
                    activeTab === tab
                      ? {
                        borderColor: "var(--color-primary)",
                        color: "var(--color-primary)",
                      }
                      : {
                        borderColor: "transparent",
                        color: "var(--text-muted)",
                      }
                  }
                  onMouseEnter={(e) => {
                    if (activeTab !== tab)
                      e.currentTarget.style.color = "var(--text-primary)";
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab)
                      e.currentTarget.style.color = "var(--text-muted)";
                  }}
                >
                  {tab === "description" ? "Description" : "Database Schema"}
                </button>
              ))}
            </div>

            {/* Panel Content */}
            <div className="max-h-[calc(100vh-220px)] min-h-[450px] overflow-y-auto p-5">
              {activeTab === "description" ? (
                question ? (
                  <>
                    {/* Description */}
                    <div
                      className="mb-6 rounded-lg p-4"
                      style={{
                        background: "var(--bg-muted)",
                        border: "1px solid var(--border-default)",
                      }}
                    >
                      <h3
                        className="mb-3 flex items-center gap-2 font-semibold"
                        style={{ color: "var(--color-primary)" }}
                      >
                        <span>▣</span> Problem Description
                      </h3>
                      <p
                        className="whitespace-pre-wrap text-sm leading-7"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {question.description}
                      </p>
                    </div>

                    {/* Constraints */}
                    {question.constraints?.length > 0 && (
                      <div className="mb-6">
                        <h3
                          className="mb-3 flex items-center gap-2 font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          <span style={{ color: "var(--color-primary)" }}>☷</span>
                          Constraints
                        </h3>
                        <ul className="space-y-2">
                          {question.constraints.map((constraint, index) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              <span style={{ color: "var(--color-primary)" }}>•</span>
                              {constraint}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Examples */}
                    {question.examples?.length > 0 && (
                      <div>
                        <h3
                          className="mb-3 flex items-center gap-2 font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          <span style={{ color: "var(--color-primary)" }}>▤</span>
                          Examples
                        </h3>
                        {question.examples.map((example, index) => (
                          <div
                            key={index}
                            className="mb-4 rounded-lg p-4"
                            style={{
                              background: "var(--bg-muted)",
                              border: "1px solid var(--border-default)",
                            }}
                          >
                            <h4
                              className="mb-3 text-sm font-semibold"
                              style={{ color: "var(--color-primary)" }}
                            >
                              Example {index + 1}
                            </h4>

                            <div className="mb-3">
                              <span
                                className="text-sm font-semibold"
                                style={{ color: "var(--text-primary)" }}
                              >
                                Input:
                              </span>
                              <pre
                                className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md p-3 text-sm"
                                style={{
                                  background: "var(--bg-surface)",
                                  border: "1px solid var(--border-default)",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                {example.input}
                              </pre>
                            </div>

                            <div>
                              <span
                                className="text-sm font-semibold"
                                style={{ color: "var(--text-primary)" }}
                              >
                                Output:
                              </span>
                              <pre
                                className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md p-3 text-sm"
                                style={{
                                  background: "var(--bg-surface)",
                                  border: "1px solid var(--border-default)",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                {example.output}
                              </pre>
                            </div>

                            {example.explanation && (
                              <p
                                className="mt-3 text-sm leading-6"
                                style={{ color: "var(--text-muted)" }}
                              >
                                {example.explanation}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                    Question details are not available.
                  </p>
                )
              ) : schemaLoading ? (
                <div
                  className="flex items-center justify-center py-10"
                  style={{ color: "var(--text-muted)" }}
                >
                  Loading database schema...
                </div>
              ) : schemaError ? (
                <div
                  className="rounded-lg p-4 text-sm"
                  style={{
                    background: "color-mix(in srgb, var(--color-danger) 8%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--color-danger) 30%, transparent)",
                    color: "var(--color-danger)",
                  }}
                >
                  {schemaError}
                </div>
              ) : schema.length > 0 ? (
                <div className="space-y-4">
                  {schema.map((table) => (
                    <div
                      key={table.name}
                      className="overflow-hidden rounded-lg"
                      style={{ border: "1px solid var(--border-default)" }}
                    >
                      {/* Table name bar */}
                      <div
                        className="flex items-center justify-between px-4 py-3"
                        style={{ background: "var(--bg-muted)" }}
                      >
                        <h3 className="font-semibold">{table.name}</h3>
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {table.columns.length} columns
                        </span>
                      </div>

                      <div
                        className="divide-y"
                        style={{ borderColor: "var(--border-default)" }}
                      >
                        {table.columns.map((column) => (
                          <div key={column.name} className="px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <p className="text-sm font-medium">{column.name}</p>
                                <p
                                  className="mt-1 text-xs"
                                  style={{ color: "var(--text-muted)" }}
                                >
                                  {column.type}
                                  {column.maxLength ? `(${column.maxLength})` : ""}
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
                              <p
                                className="mt-2 text-xs"
                                style={{ color: "var(--text-muted)" }}
                              >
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
                <div
                  className="py-10 text-center text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  No tables found in this database.
                </div>
              )}
            </div>
          </section>

          {/* RIGHT PANEL */}
          <section className="flex min-w-0 flex-col gap-4">
            {/* SQL EDITOR */}
            <div className="overflow-hidden rounded-xl bg-[#0D1117]" style={{ border: "1px solid #30363D" }}>
              {/* Editor Toolbar — dark chrome stays intentionally dark */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#30363D] bg-[#161B22] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400">▤</span>
                  <span className="text-sm font-semibold text-slate-100">PostgreSQL</span>
                  <span className="rounded bg-slate-700 px-2 py-1 text-xs text-slate-300">SQL</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={runSQL}
                    disabled={isRunning || questionsLoading || !question}
                    className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                    style={{ background: "var(--color-tertiary)" }}
                    onMouseEnter={(e) => {
                      if (!e.currentTarget.disabled)
                        e.currentTarget.style.filter = "brightness(1.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.filter = "none";
                    }}
                  >
                    {isRunning ? "Running..." : "▶ Run"}
                  </button>

                  <button
                    onClick={submitSQL}
                    disabled={isSubmitting || questionsLoading || !question}
                    className="rounded-lg px-4 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                    style={{ background: "var(--color-primary)" }}
                    onMouseEnter={(e) => {
                      if (!e.currentTarget.disabled)
                        e.currentTarget.style.background = "var(--color-primary-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--color-primary)";
                    }}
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
                    fontFamily: "'JetBrains Mono', monospace",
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
              <div
                className="rounded-xl p-4"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-default)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                {submissionError ? (
                  <div
                    className="rounded-lg p-3 text-sm"
                    style={{
                      background: "color-mix(in srgb, var(--color-danger) 8%, transparent)",
                      border: "1px solid color-mix(in srgb, var(--color-danger) 30%, transparent)",
                      color: "var(--color-danger)",
                    }}
                  >
                    {submissionError}
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold">Submission Result</h3>
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={
                          submissionResult.verdict === "ACCEPTED"
                            ? {
                              background: "color-mix(in srgb, var(--color-success) 15%, transparent)",
                              color: "var(--color-success)",
                            }
                            : {
                              background: "color-mix(in srgb, var(--color-danger) 15%, transparent)",
                              color: "var(--color-danger)",
                            }
                        }
                      >
                        {submissionResult.verdict}
                      </span>
                    </div>
                    <p
                      className="mt-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Test Cases Passed:{" "}
                      <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                        {submissionResult.passedTestCases} / {submissionResult.totalTestCases}
                      </span>
                    </p>
                  </>
                )}
              </div>
            )}

            {/* QUERY RESULT */}
            <div
              className="overflow-hidden rounded-xl"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {/* Result Header */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                style={{ borderBottom: "1px solid var(--border-default)" }}
              >
                <div>
                  <h3 className="font-semibold">Query Results</h3>
                  <p className="mt-1 text-xs" style={{ color: "var(--text-muted)" }}>
                    Output from Run SQL
                  </p>
                </div>
                {columns.length > 0 && !executionError && (
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: "color-mix(in srgb, var(--color-success) 15%, transparent)",
                      color: "var(--color-success)",
                    }}
                  >
                    {rows.length} Rows
                  </span>
                )}
              </div>

              {/* Query Error */}
              {executionError ? (
                <div
                  className="m-4 rounded-lg p-4 text-sm"
                  style={{
                    background: "color-mix(in srgb, var(--color-danger) 8%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--color-danger) 30%, transparent)",
                    color: "var(--color-danger)",
                  }}
                >
                  <p className="font-semibold">Query Error</p>
                  <p className="mt-2">{executionError}</p>
                </div>
              ) : columns.length > 0 ? (
                /* Result Table */
                <div className="overflow-x-auto p-4">
                  <div
                    className="overflow-hidden rounded-lg"
                    style={{ border: "1px solid var(--border-default)" }}
                  >
                    <table className="w-full text-left text-sm">
                      <thead style={{ background: "var(--bg-muted)" }}>
                        <tr>
                          {columns.map((column) => (
                            <th
                              key={column}
                              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide"
                              style={{
                                borderBottom: "1px solid var(--border-default)",
                                color: "var(--color-primary)",
                              }}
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
                              className="last:border-0"
                              style={{ borderBottom: "1px solid var(--border-default)" }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.background = "var(--bg-hover)")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.background = "transparent")
                              }
                            >
                              {columns.map((column) => (
                                <td
                                  key={column}
                                  className="px-4 py-3"
                                  style={{ color: "var(--text-secondary)" }}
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
                              className="px-4 py-8 text-center"
                              style={{ color: "var(--text-muted)" }}
                            >
                              Query executed successfully. No rows returned.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
                    {rows.length} rows returned
                  </p>
                </div>
              ) : (
                <div
                  className="flex min-h-36 items-center justify-center text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  {isRunning ? "Executing query..." : "Run a query to see results."}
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
