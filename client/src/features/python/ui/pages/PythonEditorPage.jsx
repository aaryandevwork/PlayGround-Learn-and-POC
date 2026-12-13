import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

import usePythonQuestion from "../../hooks/usePythonQuestion";
import usePythonExecution from "../../hooks/usePythonExecution";
import useResizablePanel from "../../hooks/useResizablePanel";

import PythonEditorHeader from "../components/PythonEditorHeader";
import ProblemPanel from "../components/ProblemPanel";
import EditorToolbar from "../components/EditorToolbar";
import CodeEditor from "../components/CodeEditor";
import EditorStatusBar from "../components/EditorStatusBar";
import ExecutionDeck from "../components/ExecutionDeck";

const DEFAULT_FALLBACK_CODE = `a = int(input())
b = int(input())

print(a + b)`;

const PythonEditorPage = () => {
  const [searchParams] = useSearchParams();
  const questionId = searchParams.get("questionId");

  const [activeTab, setActiveTab] = useState("Description");

  // Question state
  const {
    question,
    loading: questionsLoading,
    error: questionsError,
    code,
    setCode,
    input,
    setInput,
  } = usePythonQuestion(questionId, DEFAULT_FALLBACK_CODE);

  // Execution and submission state
  const {
    output,
    isRunning,
    isSubmitting,
    submissionResult,
    submissionError,
    runCode: executeCode,
    submitSolution: executeSubmission,
    clearSubmission,
    clearOutput,
  } = usePythonExecution();

  // Resizable panel
  const { leftWidth, containerRef, startDragging } = useResizablePanel(42);

  const isBusy = isRunning || isSubmitting;

  // Clear execution/submission state when question changes
  useEffect(() => {
    clearSubmission();
    clearOutput();
  }, [questionId]);

  // Run code
  const runCode = () => {
    executeCode(code, input);
  };

  // Submit solution
  const submitSolution = () => {
    executeSubmission(question?._id, code);
  };

  // Reset code
  const handleReset = () => {
    setCode(question ? question.starterCode || "" : DEFAULT_FALLBACK_CODE);

    clearSubmission();
  };

  return (
    <div
      className="flex flex-col w-full h-screen overflow-hidden font-sans"
      style={{
        background: "var(--bg-app)",
        color: "var(--text-primary)",
      }}
    >
      <PythonEditorHeader questionId={questionId} />

      <main
        ref={containerRef}
        className="flex-1 flex flex-row w-full overflow-hidden select-text"
      >
        <ProblemPanel
          questionId={questionId}
          question={question}
          loading={questionsLoading}
          error={questionsError}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setInput={setInput}
          leftWidth={leftWidth}
        />

        {/* Draggable Gutter */}
        <div
          onMouseDown={startDragging}
          className="w-1.5 cursor-col-resize flex items-center justify-center transition-colors z-20 group shrink-0"
          style={{ background: "var(--border-default)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--border-default)";
          }}
        >
          <div
            className="w-0.5 h-8 rounded-full"
            style={{ background: "var(--border-strong)" }}
          />
        </div>

        {/* Right Editor Panel */}
        <section className="flex-1 flex flex-col h-full overflow-hidden min-w-[420px] bg-[#0F172A]">
          <EditorToolbar
            isBusy={isBusy}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
            questionsLoading={questionsLoading}
            question={question}
            handleReset={handleReset}
            runCode={runCode}
            submitSolution={submitSolution}
          />

          <CodeEditor
            code={code}
            setCode={setCode}
            questionsLoading={questionsLoading}
            clearSubmission={clearSubmission}
          />

          <EditorStatusBar />

          <ExecutionDeck
            input={input}
            setInput={setInput}
            output={output}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
            submissionResult={submissionResult}
            submissionError={submissionError}
          />
        </section>
      </main>
    </div>
  );
};

export default PythonEditorPage;
