
import { lazy, Suspense } from "react";

const Editor = lazy(() =>
  import("@monaco-editor/react").then((module) => ({
    default: module.default,
  })),
);

const CodeEditor = ({
  code,
  setCode,
  questionsLoading,
  clearSubmission,
}) => {
  const handleCodeChange = (value) => {
    setCode(value ?? "");
    clearSubmission();
  };

  return (
    <div className="flex-1 relative bg-[#0B1120] overflow-hidden">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Loading editor...
          </div>
        }
      >
        <Editor
          height="100%"
          language="python"
          theme="vs-dark"
          value={code}
          onChange={handleCodeChange}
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
      </Suspense>
    </div>
  );
};

export default CodeEditor;
