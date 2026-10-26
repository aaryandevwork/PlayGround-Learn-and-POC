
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

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  // Fetch Python questions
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

  // Find selected question
  const selectedQuestion = questions.find(
    (question) => question._id === selectedQuestionId
  );

  // Change selected question
  const handleQuestionChange = (event) => {
    const questionId = event.target.value;

    const question = questions.find(
      (item) => item._id === questionId
    );

    setSelectedQuestionId(questionId);
    setOutput("");
    setSubmissionResult(null);
    setSubmissionError("");

    if (question) {
      setCode(question.starterCode || "");
      setInput("");
    }
  };

  // Run code using custom input
  const runCode = async () => {
    try {
      setIsRunning(true);
      setOutput("Running...");
      setSubmissionResult(null);
      setSubmissionError("");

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
        setOutput(
          data.output || data.message || "Execution failed"
        );
        return;
      }

      setOutput(data.output ?? "");
    } catch (error) {
      setOutput(error.message || "Could not connect to the server");
    } finally {
      setIsRunning(false);
    }
  };

  // Submit code against the question's hidden test cases
  const submitSolution = async () => {
    if (!selectedQuestionId) {
      setSubmissionError("Please select a question first.");
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionResult(null);
      setSubmissionError("");

      const response = await fetch(
        "http://localhost:3000/api/code/python/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            questionId: selectedQuestionId,
            code,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setSubmissionError(
          data.message || "Submission could not be evaluated."
        );
        return;
      }

      setSubmissionResult(data);
    } catch (error) {
      setSubmissionError(
        error.message || "Could not connect to the server."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Verdict presentation styles
  const verdictStyles = {
    ACCEPTED: "border-green-700 bg-green-950 text-green-400",
    WRONG_ANSWER: "border-red-700 bg-red-950 text-red-400",
    RUNTIME_ERROR: "border-orange-700 bg-orange-950 text-orange-400",
    TIME_LIMIT_EXCEEDED:
      "border-yellow-700 bg-yellow-950 text-yellow-400",
  };

  const verdictLabels = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  };

  const isBusy = isRunning || isSubmitting;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      {/* Header and action buttons */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Python Playground
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Solve Python questions and run your code
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={runCode}
              disabled={isBusy || questionsLoading}
              className="px-5 py-2.5 rounded-lg bg-green-700
                         hover:bg-green-600 disabled:bg-slate-700
                         disabled:cursor-not-allowed font-medium"
            >
              {isRunning ? "Running..." : "▶ Run Code"}
            </button>

            <button
              onClick={submitSolution}
              disabled={
                isBusy ||
                questionsLoading ||
                !selectedQuestionId
              }
              className="px-5 py-2.5 rounded-lg bg-blue-600
                         hover:bg-blue-500 disabled:bg-slate-700
                         disabled:cursor-not-allowed font-medium"
            >
              {isSubmitting ? "Submitting..." : "✓ Submit Solution"}
            </button>
          </div>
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
            onChange={(value) => {
              setCode(value ?? "");
              setSubmissionResult(null);
              setSubmissionError("");
            }}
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
              <h2 className="text-sm font-semibold">Custom Input</h2>
              <p className="text-xs text-slate-500 mt-1">
                Used by Run Code, not Submit Solution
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
                Output from Run Code
              </p>
            </div>

            <pre className="p-4 min-h-40 bg-slate-950 text-sm
                            font-mono text-slate-300
                            whitespace-pre-wrap overflow-auto">
              {output || "No output yet..."}
            </pre>
          </div>
        </div>
      </div>

      {/* Submission verdict */}
      {(submissionResult || submissionError) && (
        <div className="max-w-7xl mx-auto mt-6">
          {submissionError ? (
            <div className="rounded-xl border border-red-800
                            bg-red-950 p-5 text-red-300">
              <h2 className="font-semibold">Submission Failed</h2>
              <p className="text-sm mt-2">{submissionError}</p>
            </div>
          ) : (
            <div
              className={`rounded-xl border p-5 ${
                verdictStyles[submissionResult.verdict] ||
                "border-slate-700 bg-slate-900 text-slate-200"
              }`}
            >
              <h2 className="text-xl font-bold">
                {verdictLabels[submissionResult.verdict] ||
                  submissionResult.verdict}
              </h2>

              <p className="text-sm mt-2">
                Test cases passed:{" "}
                <strong>
                  {submissionResult.passedTestCases ?? 0}
                  {" / "}
                  {submissionResult.totalTestCases ?? 0}
                </strong>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PythonEditorPage;
