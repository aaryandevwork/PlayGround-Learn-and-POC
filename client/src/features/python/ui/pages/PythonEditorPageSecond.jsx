import React, { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import Editor from "@monaco-editor/react";
import { axiosInstance } from "../../../../config/axiosInstance";

const DEFAULT_FALLBACK_CODE = `a = int(input())
b = int(input())

print(a + b)`;

const PythonEditorPageSecond = () => {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");
  const navigate = useNavigate();

  // Question state
  const [question, setQuestion] = useState(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState("");
  const [activeTab, setActiveTab] = useState("Description");

  // Editor & execution state
  const [code, setCode] = useState(DEFAULT_FALLBACK_CODE);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  // Split-pane resizer state
  const [leftWidth, setLeftWidth] = useState(42);
  const isDraggingRef = useRef(false);
  const containerRef = useRef(null);

  // Drag resizer listeners
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const percentage = ((e.clientX - rect.left) / rect.width) * 100;
      if (percentage >= 28 && percentage <= 65) {
        setLeftWidth(percentage);
      }
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        document.body.style.cursor = "default";
        document.body.style.userSelect = "auto";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Fetch question
  useEffect(() => {
    let cancelled = false;

    const fetchQuestion = async () => {
      if (!questionId) {
        setQuestion(null);
        setQuestionsError("");
        setQuestionsLoading(false);
        setCode(DEFAULT_FALLBACK_CODE);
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
          setInput(fetchedQuestion.examples?.[0]?.input || "");
        }
      } catch (error) {
        if (!cancelled) {
          setQuestion(null);
          setQuestionsError(
            error.response?.data?.message ||
            error.message ||
            "Failed to load question."
          );
        }
      } finally {
        if (!cancelled) setQuestionsLoading(false);
      }
    };

    fetchQuestion();
    return () => { cancelled = true; };
  }, [questionId]);

  // Run code
  const runCode = async () => {
    try {
      setIsRunning(true);
      setOutput("Running...");
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await axiosInstance.post("/code/python", { code, input });
      setOutput(response.data.output ?? "");
    } catch (error) {
      const data = error.response?.data;
      setOutput(
        data?.output || data?.message || error.message || "Could not execute code."
      );
    } finally {
      setIsRunning(false);
    }
  };

  // Submit code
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
        setSubmissionError(data.message || "Submission could not be evaluated.");
        return;
      }
      setSubmissionResult(data);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message || error.message || "Could not submit solution."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset code
  const handleReset = () => {
    setCode(question ? question.starterCode || "" : DEFAULT_FALLBACK_CODE);
    setSubmissionResult(null);
    setSubmissionError("");
  };

  // Verdict styles (indicator colours — intentionally fixed)
  const verdictStyles = {
    ACCEPTED: "border-emerald-200 bg-emerald-50 text-emerald-700",
    WRONG_ANSWER: "border-rose-200 bg-rose-50 text-rose-700",
    RUNTIME_ERROR: "border-orange-200 bg-orange-50 text-orange-700",
    TIME_LIMIT_EXCEEDED: "border-amber-200 bg-amber-50 text-amber-700",
  };

  const verdictLabels = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  };

  const difficultyBadge = (diff = "Easy") => {
    const d = diff.toLowerCase();
    if (d === "hard") return "bg-rose-50 text-rose-600 border border-rose-200";
    if (d === "medium") return "bg-amber-50 text-amber-700 border border-amber-200";
    return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  };

  const isBusy = isRunning || isSubmitting;

  return (
    <div
      className="flex flex-col w-full h-screen overflow-hidden font-sans"
      style={{ background: "var(--bg-app)", color: "var(--text-primary)" }}
    >
      {/* ── Top Header ─────────────────────────────────────────────── */}
      <header
        className="h-14 w-full px-6 flex items-center justify-between gap-4 shrink-0 z-30 backdrop-blur-md"
        style={{
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-default)",
        }}
      >
        <div className="flex items-center gap-4 min-w-0">
          {/* Brand */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{
                background: "var(--color-primary)",
                color: "var(--button-primary-text)",
              }}
            >
              PG
            </div>
            <span className="font-bold text-base tracking-tight hidden sm:inline">
              Play<span style={{ color: "var(--color-primary)" }}>Ground</span>
            </span>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--bg-hover)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            ← Back to Problems
          </button>
        </div>

        {/* Center Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          <button
            onClick={() => navigate("/")}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--bg-hover)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            Home
          </button>
          <button
            className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              background: "var(--bg-muted)",
              color: "var(--color-primary)",
            }}
          >
            Problems
          </button>
          <button
            onClick={() => {
              if (questionId) navigate(`/student/submissions?questionId=${questionId}`);
            }}
            disabled={!questionId}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              if (!e.currentTarget.disabled) {
                e.currentTarget.style.background = "var(--bg-hover)";
                e.currentTarget.style.color = "var(--text-primary)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            My Submissions
          </button>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (questionId) navigate(`/student/submissions?questionId=${questionId}`);
            }}
            disabled={!questionId}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              border: "1px solid var(--border-default)",
              background: "var(--bg-surface)",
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
        </div>
      </header>

      {/* ── Main Split Workspace ───────────────────────────────────── */}
      <main
        ref={containerRef}
        className="flex-1 flex flex-row w-full overflow-hidden select-text"
      >
        {/* LEFT PANEL: Problem Specification */}
        <section
          style={{
            width: `${leftWidth}%`,
            background: "var(--bg-surface)",
            borderRight: "1px solid var(--border-default)",
          }}
          className="min-w-[320px] max-w-[65%] flex flex-col h-full z-10 overflow-hidden"
        >
          {/* Problem Header Strip */}
          <div
            className="px-5 py-3.5 flex flex-col gap-1.5 shrink-0"
            style={{
              background: "var(--bg-muted)",
              borderBottom: "1px solid var(--border-default)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span
                  className="px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider"
                  style={{
                    background: "var(--bg-hover)",
                    color: "var(--color-primary)",
                  }}
                >
                  Python Track
                </span>
                {questionId && (
                  <>
                    <span style={{ color: "var(--border-strong)" }}>•</span>
                    <span
                      className="truncate max-w-[140px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      ID: {questionId}
                    </span>
                  </>
                )}
              </div>
            </div>

            {questionsLoading ? (
              <div
                className="h-7 w-48 animate-pulse rounded mt-1"
                style={{ background: "var(--bg-hover)" }}
              />
            ) : questionsError ? (
              <h1 className="text-lg font-bold" style={{ color: "var(--color-danger)" }}>
                Error Loading Problem
              </h1>
            ) : (
              <div className="flex items-baseline justify-between gap-2 mt-0.5">
                <h1 className="text-xl font-bold tracking-tight">
                  {question ? question.title : "Python Interactive Sandbox"}
                </h1>
                {question?.difficulty && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold shrink-0 ${difficultyBadge(question.difficulty)}`}
                  >
                    {question.difficulty}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Sub-navigation Tabs */}
          <div
            className="flex items-center px-4 shrink-0"
            style={{
              background: "var(--bg-surface)",
              borderBottom: "1px solid var(--border-default)",
            }}
          >
            {["Description", "Examples", "Constraints"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-3 py-2 text-xs font-medium transition-all cursor-pointer"
                style={
                  activeTab === tab
                    ? {
                      color: "var(--color-primary)",
                      fontWeight: 600,
                      borderBottom: "2px solid var(--color-primary)",
                    }
                    : { color: "var(--text-secondary)", borderBottom: "2px solid transparent" }
                }
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Scrollable Problem Body */}
          <div
            className="flex-1 overflow-y-auto p-5 space-y-5 text-sm leading-relaxed"
            style={{ color: "var(--text-primary)" }}
          >
            {questionsLoading ? (
              <div className="space-y-3">
                <p className="text-xs font-mono" style={{ color: "var(--text-secondary)" }}>
                  Loading question details...
                </p>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-4 rounded animate-pulse ${i === 2 ? "w-5/6" : i === 3 ? "h-24 w-full" : "w-full"}`}
                    style={{ background: "var(--bg-hover)" }}
                  />
                ))}
              </div>
            ) : questionsError ? (
              <div
                className="p-4 rounded-lg"
                style={{
                  background: "color-mix(in srgb, var(--color-danger) 8%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--color-danger) 30%, transparent)",
                  color: "var(--color-danger)",
                }}
              >
                <h2 className="font-semibold text-sm">Could not load question</h2>
                <p className="mt-1 text-xs">{questionsError}</p>
              </div>
            ) : question ? (
              <>
                {/* Description */}
                {(activeTab === "Description" || activeTab === "Examples") && (
                  <div className="whitespace-pre-wrap">{question.description}</div>
                )}

                {/* Examples */}
                {question.examples?.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-sm font-semibold">Examples</h2>
                    {question.examples.map((example, index) => (
                      <div
                        key={index}
                        className="rounded-lg p-3.5 space-y-2"
                        style={{
                          background: "var(--bg-muted)",
                          border: "1px solid var(--border-default)",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold">
                            Example {index + 1}
                          </span>
                          <button
                            onClick={() => setInput(example.input || "")}
                            className="text-[11px] font-mono hover:underline cursor-pointer"
                            style={{ color: "var(--color-primary)" }}
                            title="Load into Custom Input"
                          >
                            Use Input ↗
                          </button>
                        </div>

                        <div
                          className="p-2.5 rounded font-mono text-xs space-y-1"
                          style={{
                            background: "var(--bg-surface)",
                            border: "1px solid var(--border-default)",
                          }}
                        >
                          <div>
                            <strong style={{ color: "var(--text-secondary)" }}>Input: </strong>
                            <span className="text-emerald-600 whitespace-pre-wrap">
                              {example.input}
                            </span>
                          </div>
                          <div>
                            <strong style={{ color: "var(--text-secondary)" }}>Output: </strong>
                            <span
                              className="font-semibold whitespace-pre-wrap"
                              style={{ color: "var(--color-primary)" }}
                            >
                              {example.output}
                            </span>
                          </div>
                          {example.explanation && (
                            <div
                              className="pt-1 border-t font-sans"
                              style={{
                                borderColor: "var(--border-default)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              <strong>Explanation: </strong>
                              {example.explanation}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Constraints */}
                {question.constraints?.length > 0 && (
                  <div
                    className="p-3.5 rounded-lg space-y-2"
                    style={{
                      background: "var(--bg-muted)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    <span className="text-xs font-semibold block">Constraints</span>
                    <ul className="space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                      {question.constraints.map((constraint, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                            style={{ background: "var(--color-primary)" }}
                          />
                          <code
                            className="px-1.5 py-0.5 rounded font-mono"
                            style={{
                              background: "var(--bg-surface)",
                              border: "1px solid var(--border-default)",
                              color: "var(--text-primary)",
                            }}
                          >
                            {constraint}
                          </code>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              /* Sandbox fallback */
              <div className="space-y-4">
                <div
                  className="p-3.5 rounded-lg"
                  style={{
                    background: "var(--bg-muted)",
                    border: "1px solid var(--border-default)",
                  }}
                >
                  <h3
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "var(--color-primary)" }}
                  >
                    Free Practice Mode
                  </h3>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    No{" "}
                    <code
                      className="font-mono px-1 rounded"
                      style={{ color: "var(--text-primary)" }}
                    >
                      questionId
                    </code>{" "}
                    parameter was provided. Write and run any Python 3 code using Custom Input.
                  </p>
                </div>

                <div
                  className="rounded-lg p-3.5 space-y-1.5"
                  style={{
                    background: "var(--bg-muted)",
                    border: "1px solid var(--border-default)",
                  }}
                >
                  <span className="font-mono text-xs font-bold">Sample Input</span>
                  <pre
                    className="p-2.5 rounded font-mono text-xs"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-default)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {"10\n20"}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Draggable Gutter */}
        <div
          onMouseDown={() => {
            isDraggingRef.current = true;
            document.body.style.cursor = "col-resize";
            document.body.style.userSelect = "none";
          }}
          className="w-1.5 cursor-col-resize flex items-center justify-center transition-colors z-20 group shrink-0"
          style={{ background: "var(--border-default)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-primary)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--border-default)")}
        >
          <div
            className="w-0.5 h-8 rounded-full"
            style={{ background: "var(--border-strong)" }}
          />
        </div>

        {/* RIGHT PANEL: Monaco Editor + Execution Deck */}
        <section className="flex-1 flex flex-col h-full overflow-hidden min-w-[420px] bg-[#0F172A]">
          {/* Editor Top Toolbar — stays dark for the editor chrome */}
          <div className="h-11 px-4 bg-[#1E293B] flex items-center justify-between text-slate-200 border-b border-slate-800 shrink-0 select-none">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0F172A] text-white border border-slate-700/70">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="font-mono text-xs font-semibold">Python 3</span>
              </div>

              <button
                onClick={handleReset}
                disabled={isBusy || questionsLoading}
                className="px-2 py-1 text-xs font-mono text-slate-400 hover:text-white hover:bg-slate-700/60 rounded transition-colors disabled:opacity-40 cursor-pointer"
                title="Reset to Starter Code"
              >
                ↺ Reset
              </button>
            </div>

            {/* Run & Submit */}
            <div className="flex items-center gap-2">
              <button
                onClick={runCode}
                disabled={isBusy || questionsLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-medium text-xs border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <span>{isRunning ? "⏳" : "▶"}</span>
                <span className="text-slate-100">{isRunning ? "Running..." : "Run Code"}</span>
              </button>

              <button
                onClick={submitSolution}
                disabled={isBusy || questionsLoading || !question}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded font-semibold text-xs text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs"
                style={{ background: "var(--color-primary)" }}
                onMouseEnter={(e) => {
                  if (!e.currentTarget.disabled)
                    e.currentTarget.style.background = "var(--color-primary-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-primary)";
                }}
              >
                <span>{isSubmitting ? "⏳" : "✓"}</span>
                <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 relative bg-[#0B1120] overflow-hidden">
            <Editor
              height="100%"
              language="python"
              theme="vs-dark"
              value={code}
              onChange={(value) => {
                setCode(value ?? "");
                setSubmissionResult(null);
                setSubmissionError("");
              }}
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                minimap: { enabled: false },
                padding: { top: 14, bottom: 14 },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                readOnly: questionsLoading,
              }}
            />
          </div>

          {/* Editor Micro-Status Bar */}
          <div className="h-6 px-4 bg-[#0F172A] border-t border-slate-800/80 flex items-center justify-between text-slate-400 font-mono text-[11px] shrink-0 select-none">
            <div className="flex items-center gap-4">
              <span>Spaces: 4</span>
              <span>UTF-8</span>
              <span className="text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Ready
              </span>
            </div>
            <span className="text-slate-500">CPython Runtime</span>
          </div>

          {/* BOTTOM EXECUTION DECK */}
          <div
            className="h-[235px] w-full p-2.5 flex flex-row gap-2.5 overflow-hidden shrink-0"
            style={{
              background: "var(--bg-muted)",
              borderTop: "1px solid var(--border-default)",
            }}
          >
            {/* Column 1: Custom Input */}
            <div
              className="w-1/3 min-w-[180px] flex flex-col h-full rounded-lg overflow-hidden"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                className="px-3 py-1.5 flex items-center justify-between"
                style={{
                  background: "var(--bg-muted)",
                  borderBottom: "1px solid var(--border-default)",
                }}
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
                  Custom Input
                </span>
                <span
                  className="px-1.5 py-0.5 rounded font-mono text-[10px] font-medium"
                  style={{
                    background: "var(--bg-hover)",
                    color: "var(--color-primary)",
                  }}
                >
                  stdin
                </span>
              </div>
              <div
                className="flex-1 p-2 flex flex-col"
                style={{ background: "var(--bg-app)" }}
              >
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter custom input..."
                  spellCheck="false"
                  className="w-full flex-1 font-mono text-xs p-2 rounded resize-none focus:outline-none"
                  style={{
                    background: "var(--input-bg)",
                    color: "var(--text-primary)",
                    border: "1px solid var(--input-border)",
                  }}
                />
              </div>
            </div>

            {/* Column 2: Output */}
            <div
              className="w-1/3 min-w-[180px] flex flex-col h-full rounded-lg overflow-hidden"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                className="px-3 py-1.5 flex items-center justify-between"
                style={{
                  background: "var(--bg-muted)",
                  borderBottom: "1px solid var(--border-default)",
                }}
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
                  Output (stdout)
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-medium border ${isRunning
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : output
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : ""
                    }`}
                  style={
                    !isRunning && !output
                      ? {
                        background: "var(--bg-hover)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-default)",
                      }
                      : {}
                  }
                >
                  {isRunning ? "Running" : output ? "Ready" : "Idle"}
                </span>
              </div>
              <div
                className="flex-1 p-2 overflow-y-auto"
                style={{ background: "var(--bg-app)" }}
              >
                <pre
                  className="min-h-full w-full p-2.5 rounded font-mono text-xs whitespace-pre-wrap break-words"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-default)",
                    color: "var(--text-primary)",
                  }}
                >
                  {output || (
                    <span style={{ color: "var(--text-muted)" }}>
                      Click "Run Code" to see output...
                    </span>
                  )}
                </pre>
              </div>
            </div>

            {/* Column 3: Test Suites / Verdict */}
            <div
              className="w-1/3 min-w-[200px] flex flex-col h-full rounded-lg overflow-hidden"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                className="px-3 py-1.5 flex items-center justify-between"
                style={{
                  background: "var(--bg-muted)",
                  borderBottom: "1px solid var(--border-default)",
                }}
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
                  Test Suites
                </span>
                {submissionResult && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold border ${verdictStyles[submissionResult.verdict] ||
                      ""
                      }`}
                    style={
                      !verdictStyles[submissionResult.verdict]
                        ? {
                          background: "var(--bg-hover)",
                          color: "var(--color-primary)",
                          border: "1px solid var(--border-default)",
                        }
                        : {}
                    }
                  >
                    {submissionResult.passedTestCases ?? 0} /{" "}
                    {submissionResult.totalTestCases ?? 0} Passed
                  </span>
                )}
              </div>

              <div
                className="flex-1 p-2.5 overflow-y-auto flex flex-col justify-center"
                style={{ background: "var(--bg-app)" }}
              >
                {isSubmitting ? (
                  <div
                    className="text-center font-mono text-xs animate-pulse"
                    style={{ color: "var(--color-primary)" }}
                  >
                    Evaluating hidden test cases...
                  </div>
                ) : submissionError ? (
                  <div className="p-2.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 space-y-1">
                    <div className="font-semibold text-xs">Submission Failed</div>
                    <p className="text-[11px] leading-snug">{submissionError}</p>
                  </div>
                ) : submissionResult ? (
                  <div
                    className={`p-3 rounded-lg border space-y-1.5 ${verdictStyles[submissionResult.verdict] || ""
                      }`}
                    style={
                      !verdictStyles[submissionResult.verdict]
                        ? {
                          background: "var(--bg-surface)",
                          border: "1px solid var(--border-default)",
                          color: "var(--text-primary)",
                        }
                        : {}
                    }
                  >
                    <div className="text-sm font-bold">
                      {verdictLabels[submissionResult.verdict] || submissionResult.verdict}
                    </div>
                    <div className="text-xs font-mono">
                      Passed:{" "}
                      <strong>
                        {submissionResult.passedTestCases ?? 0} /{" "}
                        {submissionResult.totalTestCases ?? 0}
                      </strong>
                    </div>
                  </div>
                ) : (
                  <div
                    className="p-3 rounded-lg text-center space-y-1"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-default)",
                    }}
                  >
                    <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      No submission yet
                    </p>
                    <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                      Click <strong>Submit</strong> to run hidden test cases.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PythonEditorPageSecond;
