import { useState } from "react";
import Editor from "@monaco-editor/react";

const PythonEditorPage = () => {
  const [code, setCode] = useState(`a = int(input())
b = int(input())
    
print(a + b)`);

  const [input, setInput] = useState("10\n20");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const runCode = async () => {
    try {
      setIsRunning(true);
      setOutput("Running...");

      const response = await fetch("http://localhost:3000/api/code/python", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code,
          input,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setOutput(data.output || data.message);
        return;
      }

      setOutput(data.output);
    } catch (error) {
      setOutput(error.message);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Python Playground</h1>

            <p className="text-sm text-slate-400 mt-1">
              Write, run and test your Python code
            </p>
          </div>

          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg
                       bg-green-600 hover:bg-green-500
                       disabled:bg-slate-700 disabled:cursor-not-allowed
                       font-medium transition"
          >
            {isRunning ? (
              <>
                <span className="animate-spin">⟳</span>
                Running...
              </>
            ) : (
              <>▶ Run Code</>
            )}
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Editor */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
          {/* Editor Header */}
          <div
            className="flex items-center justify-between px-4 py-3
                          border-b border-slate-800 bg-slate-900"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">Code</span>

              <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">
                Python
              </span>
            </div>

            <span className="text-xs text-slate-500">Python 3</span>
          </div>

          {/* Monaco */}
          <Editor
            height="600px"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 15,
              minimap: {
                enabled: false,
              },
              padding: {
                top: 15,
              },
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>

        {/* Right Panel */}
        <div className="flex flex-col gap-5">
          {/* Input */}
          <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800">
              <h2 className="text-sm font-semibold">Input</h2>

              <p className="text-xs text-slate-500 mt-1">
                Enter input for your program
              </p>
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter input..."
              className="w-full h-40 bg-slate-950 text-slate-200
                         p-4 text-sm font-mono outline-none
                         resize-none placeholder:text-slate-600
                         focus:ring-1 focus:ring-green-600"
            />
          </div>

          {/* Output */}
          <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800">
              <h2 className="text-sm font-semibold">Output</h2>

              <p className="text-xs text-slate-500 mt-1">
                Program output will appear here
              </p>
            </div>

            <pre
              className="p-4 min-h-60 bg-slate-950
                            text-sm font-mono text-slate-300
                            whitespace-pre-wrap overflow-auto"
            >
              {output || "No output yet..."}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PythonEditorPage;
