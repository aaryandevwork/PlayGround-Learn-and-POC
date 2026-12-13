
import Editor from "@monaco-editor/react";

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
    </div>
  );
};

export default CodeEditor;
