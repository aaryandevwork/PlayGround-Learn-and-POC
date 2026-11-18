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

  // Fetch only the question received from QuestionDetailsPage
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
          "Could not execute code."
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

  // Reset code to starterCode or fallback
  const handleReset = () => {
    setCode(question ? question.starterCode || "" : DEFAULT_FALLBACK_CODE);
    setSubmissionResult(null);
    setSubmissionError("");
  };

  // Light-themed verdict styles for the bottom-right Test Suites panel
  const lightVerdictStyles = {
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
    if (d === "medium")
      return "bg-amber-50 text-amber-700 border border-amber-200";
    return "bg-[#ECFDF5] text-[#059669] border border-emerald-200";
  };

  const isBusy = isRunning || isSubmitting;

  return (
    <div className="flex flex-col w-full h-screen bg-[#faf8ff] text-[#131b2e] overflow-hidden font-sans">
      {/* Top Fixed Header */}
      <header className="h-14 w-full bg-white/95 backdrop-blur-md border-b border-[#e2e7ff] px-6 flex items-center justify-between gap-4 shrink-0 z-30">
        <div className="flex items-center gap-4 min-w-0">
          {/* Brand */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
          >
            <div className="w-7 h-7 rounded-lg bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">
              PG
            </div>
            <span className="font-bold text-base tracking-tight text-[#131b2e] hidden sm:inline">
              Play<span className="text-[#4f46e5]">Ground</span>
            </span>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="text-xs font-medium text-[#464555] hover:text-[#131b2e] hover:bg-[#f2f3ff] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            ← Back to Problems
          </button>
        </div>

        {/* Center Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          <button
            onClick={() => navigate("/")}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#464555] hover:text-[#131b2e] hover:bg-[#f2f3ff] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#eaedff] text-[#3525cd] cursor-pointer">
            Problems
          </button>
          <button
            onClick={() => {
              if (questionId) {
                navigate(`/student/submissions?questionId=${questionId}`);
              }
            }}
            disabled={!questionId}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#464555] hover:text-[#131b2e] hover:bg-[#f2f3ff] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            My Submissions
          </button>
        </nav>

        {/* Right Quick Action */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (questionId) {
                navigate(`/student/submissions?questionId=${questionId}`);
              }
            }}
            disabled={!questionId}
            className="px-3 py-1.5 rounded-lg border border-[#c7c4d8] bg-white hover:bg-[#f2f3ff] text-xs font-semibold text-[#131b2e] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            My Submissions
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main
        ref={containerRef}
        className="flex-1 flex flex-row w-full overflow-hidden select-text"
      >
        {/* LEFT PANEL: Problem Specification (~42%) */}
        <section
          style={{ width: `${leftWidth}%` }}
          className="min-w-[320px] max-w-[65%] flex flex-col h-full bg-white border-r border-[#e2e7ff] z-10 overflow-hidden"
        >
          {/* Problem Header Strip */}
          <div className="px-5 py-3.5 bg-[#f2f3ff] border-b border-[#e2e7ff] flex flex-col gap-1.5 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="px-1.5 py-0.5 rounded bg-[#eaedff] text-[#3525cd] font-semibold uppercase tracking-wider">
                  Python Track
                </span>
                {questionId && (
                  <>
                    <span className="text-[#c7c4d8]">•</span>
                    <span className="text-[#464555] truncate max-w-[140px]">
                      ID: {questionId}
                    </span>
                  </>
                )}
              </div>
            </div>

            {questionsLoading ? (
              <div className="h-7 w-48 bg-[#eaedff] animate-pulse rounded mt-1" />
            ) : questionsError ? (
              <h1 className="text-lg font-bold text-[#ba1a1a]">
                Error Loading Problem
              </h1>
            ) : (
              <div className="flex items-baseline justify-between gap-2 mt-0.5">
                <h1 className="text-xl font-bold text-[#131b2e] tracking-tight">
                  {question ? question.title : "Python Interactive Sandbox"}
                </h1>
                {question?.difficulty && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold shrink-0 ${difficultyBadge(
                      question.difficulty
                    )}`}
                  >
                    {question.difficulty}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Sub-navigation Tabs */}
          <div className="flex items-center px-4 bg-white border-b border-[#eaedff] shrink-0">
            {["Description", "Examples", "Constraints"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                  activeTab === tab
                    ? "text-[#3525cd] font-semibold border-b-2 border-[#4f46e5]"
                    : "text-[#464555] hover:text-[#131b2e]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Scrollable Problem Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm leading-relaxed text-[#131b2e]">
            {questionsLoading ? (
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#464555]">
                  Loading question details...
                </p>
                <div className="h-4 bg-[#f2f3ff] rounded w-full animate-pulse" />
                <div className="h-4 bg-[#f2f3ff] rounded w-5/6 animate-pulse" />
                <div className="h-24 bg-[#f2f3ff] rounded w-full animate-pulse" />
              </div>
            ) : questionsError ? (
              <div className="p-4 rounded-lg bg-[#ffdad6]/50 border border-[#ba1a1a]/30 text-[#93000a]">
                <h2 className="font-semibold text-sm">
                  Could not load question
                </h2>
                <p className="mt-1 text-xs">{questionsError}</p>
              </div>
            ) : question ? (
              <>
                {/* Description */}
                {(activeTab === "Description" || activeTab === "Examples") && (
                  <div className="whitespace-pre-wrap text-[#131b2e]">
                    {question.description}
                  </div>
                )}

                {/* Examples */}
                {question.examples?.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-sm font-semibold text-[#131b2e]">
                      Examples
                    </h2>
                    {question.examples.map((example, index) => (
                      <div
                        key={index}
                        className="bg-[#f2f3ff] rounded-lg p-3.5 border border-[#e2e7ff] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-[#131b2e]">
                            Example {index + 1}
                          </span>
                          <button
                            onClick={() => setInput(example.input || "")}
                            className="text-[11px] font-mono text-[#4f46e5] hover:underline cursor-pointer"
                            title="Load into Custom Input"
                          >
                            Use Input ↗
                          </button>
                        </div>

                        <div className="bg-white p-2.5 rounded border border-[#e2e7ff] font-mono text-xs space-y-1">
                          <div>
                            <strong className="text-[#464555]">Input: </strong>
                            <span className="text-[#059669] whitespace-pre-wrap">
                              {example.input}
                            </span>
                          </div>
                          <div>
                            <strong className="text-[#464555]">Output: </strong>
                            <span className="text-[#3525cd] font-semibold whitespace-pre-wrap">
                              {example.output}
                            </span>
                          </div>
                          {example.explanation && (
                            <div className="pt-1 border-t border-[#f2f3ff] text-[#464555] font-sans">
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
                  <div className="p-3.5 bg-[#f2f3ff] rounded-lg border border-[#e2e7ff] space-y-2">
                    <span className="text-xs font-semibold text-[#131b2e] block">
                      Constraints
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#464555]">
                      {question.constraints.map((constraint, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4f46e5] mt-1.5 shrink-0" />
                          <code className="px-1.5 py-0.5 rounded bg-white border border-[#e2e7ff] font-mono text-[#131b2e]">
                            {constraint}
                          </code>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              /* Fallback Sandbox Mode when no questionId is in URL */
              <div className="space-y-4">
                <div className="p-3.5 rounded-lg bg-[#f2f3ff] border border-[#e2e7ff]">
                  <h3 className="text-xs font-semibold text-[#3525cd] uppercase tracking-wider mb-1">
                    Free Practice Mode
                  </h3>
                  <p className="text-xs text-[#464555]">
                    No <code className="font-mono text-[#131b2e]">questionId</code>{" "}
                    parameter was provided in the URL. You can write and run any
                    Python 3 code using Custom Input on the right.
                  </p>
                </div>

                <div className="bg-[#f2f3ff] rounded-lg p-3.5 border border-[#e2e7ff] space-y-1.5">
                  <span className="font-mono text-xs font-bold text-[#131b2e]">
                    Sample Input
                  </span>
                  <pre className="bg-white p-2.5 rounded border border-[#e2e7ff] font-mono text-xs text-[#131b2e]">
                    {"10\n20"}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Draggable Gutter Divider */}
        <div
          onMouseDown={() => {
            isDraggingRef.current = true;
            document.body.style.cursor = "col-resize";
            document.body.style.userSelect = "none";
          }}
          className="w-1.5 bg-[#eaedff] hover:bg-[#4f46e5]/40 cursor-col-resize flex items-center justify-center transition-colors z-20 group shrink-0"
        >
          <div className="w-0.5 h-8 rounded-full bg-[#c7c4d8] group-hover:bg-[#4f46e5] transition-colors" />
        </div>

        {/* RIGHT PANEL: Dark Monaco Editor + Light Bottom Execution Deck */}
        <section className="flex-1 flex flex-col h-full bg-[#0F172A] overflow-hidden min-w-[420px]">
          {/* Editor Top Action Toolbar */}
          <div className="h-11 px-4 bg-[#1E293B] flex items-center justify-between text-[#E2E8F0] border-b border-slate-800 shrink-0 select-none">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0F172A] text-white border border-slate-700/70">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="font-mono text-xs font-semibold">
                  Python 3
                </span>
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

            {/* Run & Submit Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={runCode}
                disabled={isBusy || questionsLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-medium text-xs border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <span>{isRunning ? "⏳" : "▶"}</span>
                <span className="text-slate-100">
                  {isRunning ? "Running..." : "Run Code"}
                </span>
              </button>

              <button
                onClick={submitSolution}
                disabled={isBusy || questionsLoading || !question}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold text-xs disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs"
              >
                <span>{isSubmitting ? "⏳" : "✓"}</span>
                <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
              </button>
            </div>
          </div>

          {/* Monaco Code Editor Area */}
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

          {/* Editor Micro-Status Sub-bar */}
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

          {/* BOTTOM EXECUTION DECK: LIGHT THEME (3 Side-by-Side Columns) */}
          <div className="h-[235px] w-full bg-[#eaedff] border-t border-[#c7c4d8] p-2.5 flex flex-row gap-2.5 overflow-hidden shrink-0">
            {/* Column 1: Custom Input (Light Theme) */}
            <div className="w-1/3 min-w-[180px] flex flex-col h-full bg-white rounded-lg border border-[#c7c4d8] overflow-hidden shadow-2xs">
              <div className="px-3 py-1.5 bg-[#f2f3ff] border-b border-[#e2e7ff] flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#131b2e]">
                  Custom Input
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#eaedff] text-[#3525cd] font-mono text-[10px] font-medium">
                  stdin
                </span>
              </div>
              <div className="flex-1 p-2 bg-[#faf8ff] flex flex-col">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter custom input..."
                  spellCheck="false"
                  className="w-full flex-1 bg-white text-[#131b2e] font-mono text-xs p-2 rounded border border-[#c7c4d8] resize-none focus:outline-none focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5]/30 placeholder:text-[#777587]"
                />
              </div>
            </div>

            {/* Column 2: Output (Light Theme) */}
            <div className="w-1/3 min-w-[180px] flex flex-col h-full bg-white rounded-lg border border-[#c7c4d8] overflow-hidden shadow-2xs">
              <div className="px-3 py-1.5 bg-[#f2f3ff] border-b border-[#e2e7ff] flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#131b2e]">
                  Output (stdout)
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-medium border ${
                    isRunning
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : output
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-[#eaedff] text-[#464555] border-[#c7c4d8]"
                  }`}
                >
                  {isRunning ? "Running" : output ? "Ready" : "Idle"}
                </span>
              </div>
              <div className="flex-1 p-2 bg-[#faf8ff] overflow-y-auto">
                <pre className="min-h-full w-full p-2.5 bg-white rounded border border-[#e2e7ff] font-mono text-xs text-[#131b2e] whitespace-pre-wrap break-words">
                  {output || (
                    <span className="text-[#777587]">
                      Click "Run Code" to see output...
                    </span>
                  )}
                </pre>
              </div>
            </div>

            {/* Column 3: Submission Verdict & Test Suites (Light Theme) */}
            <div className="w-1/3 min-w-[200px] flex flex-col h-full bg-white rounded-lg border border-[#c7c4d8] overflow-hidden shadow-2xs">
              <div className="px-3 py-1.5 bg-[#f2f3ff] border-b border-[#e2e7ff] flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#131b2e]">
                  Test Suites
                </span>
                {submissionResult && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold border ${
                      lightVerdictStyles[submissionResult.verdict] ||
                      "bg-[#eaedff] text-[#3525cd] border-[#c7c4d8]"
                    }`}
                  >
                    {submissionResult.passedTestCases ?? 0} /{" "}
                    {submissionResult.totalTestCases ?? 0} Passed
                  </span>
                )}
              </div>

              <div className="flex-1 p-2.5 bg-[#faf8ff] overflow-y-auto flex flex-col justify-center">
                {isSubmitting ? (
                  <div className="text-center font-mono text-xs text-[#4f46e5] animate-pulse">
                    Evaluating hidden test cases...
                  </div>
                ) : submissionError ? (
                  <div className="p-2.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 space-y-1">
                    <div className="font-semibold text-xs">
                      Submission Failed
                    </div>
                    <p className="text-[11px] leading-snug">
                      {submissionError}
                    </p>
                  </div>
                ) : submissionResult ? (
                  <div
                    className={`p-3 rounded-lg border space-y-1.5 ${
                      lightVerdictStyles[submissionResult.verdict] ||
                      "border-[#c7c4d8] bg-white text-[#131b2e]"
                    }`}
                  >
                    <div className="text-sm font-bold">
                      {verdictLabels[submissionResult.verdict] ||
                        submissionResult.verdict}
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
                  <div className="p-3 rounded-lg bg-white border border-[#e2e7ff] text-center space-y-1">
                    <p className="text-xs font-medium text-[#464555]">
                      No submission yet
                    </p>
                    <p className="text-[11px] text-[#777587]">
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