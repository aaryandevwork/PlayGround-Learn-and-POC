import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";

const PythonEditorPage = () => {
  const [questions, setQuestions] = useState([]);
  const [selectedQuestionId, setSelectedQuestionId] = useState("");
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState("");

  const [code, setCode] = useState(`a = int(input())
b = int(input())

print(a + b)`);

  const [input, setInput] = useState("10\n20");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // 1. Fetch Python questions from the backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setQuestionsLoading(true);
        setQuestionsError("");

        const response = await fetch(
          "http://localhost:3000/api/questions?type=python"
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to fetch questions"
          );
        }

        const fetchedQuestions = result.data || [];

        setQuestions(fetchedQuestions);

        // Select the first question automatically
        if (fetchedQuestions.length > 0) {
          const firstQuestion = fetchedQuestions[0];

          setSelectedQuestionId(firstQuestion._id);
          setCode(firstQuestion.starterCode || "");
        }
      } catch (error) {
        setQuestionsError(error.message);
      } finally {
        setQuestionsLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  // 2. Find the currently selected question
  const selectedQuestion = questions.find(
    (question) => question._id === selectedQuestionId
  );

  // 3. Handle question selection
  const handleQuestionChange = (event) => {
    const questionId = event.target.value;

    const question = questions.find(
      (item) => item._id === questionId
    );

    setSelectedQuestionId(questionId);

    if (question) {
      setCode(question.starterCode || "");
      setInput("");
      setOutput("");
    }
  };

  // 4. Execute Python code using the existing backend API
  const runCode = async () => {
    try {
      setIsRunning(true);
      setOutput("Running...");

      const response = await fetch(
        "http://localhost:3000/api/code/python",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code, input }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setOutput(data.output || data.message || "Execution failed");
        return;
      }

      setOutput(data.output ?? "");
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
        <div className="flex flex-col sm:flex-row sm:items-center
                        justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Python Playground
            </h1>

            <p className="text-sm text-slate-400 mt-1">
              Solve Python questions and run your code
            </p>
          </div>

          <button
            onClick={runCode}
            disabled={isRunning || questionsLoading}
            className="flex items-center justify-center gap-2 px-5 py-2.5
                       rounded-lg bg-green-600 hover:bg-green-500
                       disabled:bg-slate-700 disabled:cursor-not-allowed
                       font-medium transition"
          >
            {isRunning ? "Running..." : "▶ Run Code"}
          </button>
        </div>
      </div>

      {/* Questions section */}
      <div className="max-w-7xl mx-auto mb-6 bg-slate-900
                      rounded-xl border border-slate-800 p-5">
        <label
          htmlFor="python-question"
          className="block text-sm font-semibold mb-2"
        >
          Select a Python Question
        </label>

        {questionsLoading ? (
          <p className="text-sm text-slate-400">
            Loading questions...
          </p>
        ) : questionsError ? (
          <p className="text-sm text-red-400">
            Could not load questions: {questionsError}
          </p>
        ) : questions.length === 0 ? (
          <p className="text-sm text-slate-400">
            No Python questions found.
          </p>
        ) : (
          <select
            id="python-question"
            value={selectedQuestionId}
            onChange={handleQuestionChange}
            className="w-full bg-slate-950 border border-slate-700
                       rounded-lg p-3 text-sm outline-none
                       focus:ring-1 focus:ring-green-600"
          >
            {questions.map((question) => (
              <option key={question._id} value={question._id}>
                {question.title} ({question.difficulty})
              </option>
            ))}
          </select>
        )}

        {selectedQuestion && (
          <div className="mt-5">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h2 className="text-xl font-semibold">
                {selectedQuestion.title}
              </h2>

              <span className="text-xs bg-slate-800 px-2 py-1
                               rounded text-green-400">
                {selectedQuestion.difficulty}
              </span>
            </div>

            <p className="text-sm text-slate-300 whitespace-pre-wrap">
              {selectedQuestion.description}
            </p>

            {selectedQuestion.constraints?.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold mb-2">
                  Constraints
                </h3>

                <ul className="list-disc list-inside text-sm
                               text-slate-400 space-y-1">
                  {selectedQuestion.constraints.map(
                    (constraint, index) => (
                      <li key={index}>{constraint}</li>
                    )
                  )}
                </ul>
              </div>
            )}

            {selectedQuestion.examples?.map((example, index) => (
              <div
                key={index}
                className="mt-4 bg-slate-950 rounded-lg p-4
                           border border-slate-800"
              >
                <h3 className="text-sm font-semibold mb-2">
                  Example {index + 1}
                </h3>

                <p className="text-sm text-slate-400">
                  <span className="text-slate-200">Input: </span>
                  {example.input}
                </p>

                <p className="text-sm text-slate-400 mt-1">
                  <span className="text-slate-200">Output: </span>
                  {example.output}
                </p>

                {example.explanation && (
                  <p className="text-sm text-slate-400 mt-2">
                    {example.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editor and execution panels */}
      <div className="max-w-7xl mx-auto grid grid-cols-1
                      lg:grid-cols-3 gap-5">
        {/* Editor */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl
                        border border-slate-800 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3
                          border-b border-slate-800">
            <span className="text-sm font-medium">Code Editor</span>
            <span className="text-xs text-slate-400">Python 3</span>
          </div>

          <Editor
            height="600px"
            language="python"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value ?? "")}
            options={{
              fontSize: 15,
              minimap: { enabled: false },
              padding: { top: 15 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>

        {/* Input and Output */}
        <div className="flex flex-col gap-5">
          <div className="bg-slate-900 rounded-xl border
                          border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800">
              <h2 className="text-sm font-semibold">Input</h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter input for your program
              </p>
            </div>

            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Enter input..."
              className="w-full h-40 bg-slate-950 text-slate-200
                         p-4 text-sm font-mono outline-none resize-none
                         placeholder:text-slate-600
                         focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div className="flex-1 bg-slate-900 rounded-xl
                          border border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800">
              <h2 className="text-sm font-semibold">Output</h2>
              <p className="text-xs text-slate-500 mt-1">
                Program output will appear here
              </p>
            </div>

            <pre className="p-4 min-h-60 bg-slate-950 text-sm
                            font-mono text-slate-300
                            whitespace-pre-wrap overflow-auto">
              {output || "No output yet..."}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PythonEditorPage;
