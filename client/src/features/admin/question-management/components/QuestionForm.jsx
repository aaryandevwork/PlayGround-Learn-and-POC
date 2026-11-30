import { useEffect, useState } from "react";

const QuestionForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState({
    title: "",
    type: "python",
    difficulty: "easy",
    description: "",
    points: 10,
    starterCode: "",
  });

  const [testCases, setTestCases] = useState([
    { input: "", expectedOutput: "" },
  ]);

  const [sqlTestCases, setSqlTestCases] = useState([
    {
      setupSql: "",
      expectedColumns: "",
      expectedRows: "[]",
      orderMatters: false,
    },
  ]);

  const [examples, setExamples] = useState([
    {
      input: "",
      output: "",
      explanation: "",
    },
  ]);

  const [sampleSetupSql, setSampleSetupSql] = useState("");

  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialData) return;

    setFormData({
      title: initialData.title || "",
      type: initialData.type || "python",
      difficulty: initialData.difficulty || "easy",
      description: initialData.description || "",
      points: initialData.points ?? 10,
      starterCode: initialData.starterCode || "",
    });

    setExamples(
      initialData.examples?.length
        ? initialData.examples.map((example) => ({
            input: example.input || "",
            output: example.output || "",
            explanation: example.explanation || "",
          }))
        : [{ input: "", output: "", explanation: "" }],
    );

    setTestCases(
      initialData.testCases?.length
        ? initialData.testCases.map((testCase) => ({
            input: testCase.input || "",
            expectedOutput: testCase.expectedOutput || "",
          }))
        : [{ input: "", expectedOutput: "" }],
    );

    setSqlTestCases(
      initialData.sqlTestCases?.length
        ? initialData.sqlTestCases.map((testCase) => ({
            setupSql: testCase.setupSql || "",
            expectedColumns: (testCase.expectedColumns || []).join(", "),
            expectedRows: JSON.stringify(testCase.expectedRows ?? [], null, 2),
            orderMatters: testCase.orderMatters ?? false,
          }))
        : [
            {
              setupSql: "",
              expectedColumns: "",
              expectedRows: "[]",
              orderMatters: false,
            },
          ],
    );

    setSampleSetupSql(initialData.sampleSetupSql || "");
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "points" ? Number(value) : value,
    }));
  };

  // Python test cases
  const handlePythonTestCaseChange = (index, field, value) => {
    setTestCases((prev) =>
      prev.map((testCase, i) =>
        i === index ? { ...testCase, [field]: value } : testCase,
      ),
    );
  };

  const addPythonTestCase = () => {
    setTestCases((prev) => [...prev, { input: "", expectedOutput: "" }]);
  };

  const removePythonTestCase = (index) => {
    setTestCases((prev) => prev.filter((_, i) => i !== index));
  };

  // SQL test cases
  const handleSqlTestCaseChange = (index, field, value) => {
    setSqlTestCases((prev) =>
      prev.map((testCase, i) =>
        i === index ? { ...testCase, [field]: value } : testCase,
      ),
    );
  };

  const addSqlTestCase = () => {
    setSqlTestCases((prev) => [
      ...prev,
      {
        setupSql: "",
        expectedColumns: "",
        expectedRows: "[]",
        orderMatters: false,
      },
    ]);
  };

  const removeSqlTestCase = (index) => {
    setSqlTestCases((prev) => prev.filter((_, i) => i !== index));
  };

  const handleExampleChange = (index, field, value) => {
    setExamples((prev) =>
      prev.map((example, i) =>
        i === index ? { ...example, [field]: value } : example,
      ),
    );
  };

  const addExample = () => {
    setExamples((prev) => [
      ...prev,
      { input: "", output: "", explanation: "" },
    ]);
  };

  const removeExample = (index) => {
    setExamples((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    try {
      if (formData.type === "python") {
        if (testCases.length === 0) {
          throw new Error("Add at least one Python test case.");
        }

        onSubmit({
          ...formData,
          examples,
          testCases,
        });
      } else {
        if (sqlTestCases.length === 0) {
          throw new Error("Add at least one SQL test case.");
        }

        const formattedSqlTestCases = sqlTestCases.map((testCase) => {
          const expectedRows = JSON.parse(testCase.expectedRows);

          if (
            !Array.isArray(expectedRows) ||
            !expectedRows.every(Array.isArray)
          ) {
            throw new Error("Expected Rows must be a valid 2D JSON array.");
          }

          return {
            setupSql: testCase.setupSql,
            expectedColumns: testCase.expectedColumns
              .split(",")
              .map((column) => column.trim())
              .filter(Boolean),
            expectedRows,
            orderMatters: testCase.orderMatters,
          };
        });

        onSubmit({
          ...formData,
          starterCode: "",
          examples,
          sampleSetupSql,
          sqlTestCases: formattedSqlTestCases,
        });
      }
    } catch (err) {
      setError(err.message || "Invalid form data.");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Details */}
      <div>
        <label className="mb-2 block text-sm font-medium">Question Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Sum of Two Numbers"
          required
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Question Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="python">Python</option>
            <option value="sql">SQL</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Difficulty</label>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Problem Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Explain the problem..."
          rows={6}
          required
          className={inputClass}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Examples</h3>

          <button
            type="button"
            onClick={addExample}
            className="text-sm font-medium text-[var(--color-primary)]"
          >
            + Add Example
          </button>
        </div>

        {examples.map((example, index) => (
          <div
            key={index}
            className="space-y-3 rounded-lg border border-[var(--border-default)] p-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold">Example {index + 1}</h4>

              <button
                type="button"
                disabled={examples.length === 1}
                onClick={() => removeExample(index)}
                className="text-sm text-red-500 disabled:opacity-40"
              >
                Remove
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm">Input</label>
              <textarea
                value={example.input}
                onChange={(e) =>
                  handleExampleChange(index, "input", e.target.value)
                }
                rows={2}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">Output</label>
              <textarea
                value={example.output}
                onChange={(e) =>
                  handleExampleChange(index, "output", e.target.value)
                }
                rows={2}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">Explanation</label>
              <textarea
                value={example.explanation}
                onChange={(e) =>
                  handleExampleChange(index, "explanation", e.target.value)
                }
                rows={2}
                className={inputClass}
              />
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Points</label>
        <input
          type="number"
          name="points"
          value={formData.points}
          onChange={handleChange}
          min="0"
          required
          className={inputClass}
        />
      </div>

      {/* Python Fields */}
      {formData.type === "python" && (
        <>
          <div>
            <label className="mb-2 block text-sm font-medium">
              Starter Code
            </label>
            <textarea
              name="starterCode"
              value={formData.starterCode}
              onChange={handleChange}
              placeholder="Write starter Python code..."
              rows={5}
              className={`${inputClass} font-mono text-sm`}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Python Test Cases</h3>
              <button
                type="button"
                onClick={addPythonTestCase}
                className="text-sm font-medium text-[var(--color-primary)]"
              >
                + Add Test Case
              </button>
            </div>

            {testCases.map((testCase, index) => (
              <div
                key={index}
                className="space-y-3 rounded-lg border border-[var(--border-default)] p-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">
                    Test Case {index + 1}
                  </h4>

                  <button
                    type="button"
                    disabled={testCases.length === 1}
                    onClick={() => removePythonTestCase(index)}
                    className="text-sm text-red-500 disabled:opacity-40"
                  >
                    Remove
                  </button>
                </div>

                <div>
                  <label className="mb-2 block text-sm">Input</label>
                  <textarea
                    value={testCase.input}
                    onChange={(e) =>
                      handlePythonTestCaseChange(index, "input", e.target.value)
                    }
                    rows={3}
                    placeholder={"10\n20"}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm">Expected Output</label>
                  <textarea
                    value={testCase.expectedOutput}
                    onChange={(e) =>
                      handlePythonTestCaseChange(
                        index,
                        "expectedOutput",
                        e.target.value,
                      )
                    }
                    rows={2}
                    placeholder="30"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* SQL Fields */}
      {formData.type === "sql" && (
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Sample Setup SQL
            </label>

            <textarea
              value={sampleSetupSql}
              onChange={(e) => setSampleSetupSql(e.target.value)}
              rows={8}
              placeholder="CREATE TABLE employees (...); INSERT INTO employees ..."
              className={`${inputClass} font-mono text-sm`}
            />

            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Students can use this sample database to understand the question.
            </p>
          </div>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">SQL Test Cases</h3>
            <button
              type="button"
              onClick={addSqlTestCase}
              className="text-sm font-medium text-[var(--color-primary)]"
            >
              + Add Test Case
            </button>
          </div>

          {sqlTestCases.map((testCase, index) => (
            <div
              key={index}
              className="space-y-3 rounded-lg border border-[var(--border-default)] p-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">
                  SQL Test Case {index + 1}
                </h4>

                <button
                  type="button"
                  disabled={sqlTestCases.length === 1}
                  onClick={() => removeSqlTestCase(index)}
                  className="text-sm text-red-500 disabled:opacity-40"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="mb-2 block text-sm">Setup SQL</label>
                <textarea
                  value={testCase.setupSql}
                  onChange={(e) =>
                    handleSqlTestCaseChange(index, "setupSql", e.target.value)
                  }
                  rows={5}
                  placeholder="CREATE TABLE employees (...); INSERT INTO employees ..."
                  className={`${inputClass} font-mono text-sm`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">
                  Expected Columns (comma separated)
                </label>
                <input
                  value={testCase.expectedColumns}
                  onChange={(e) =>
                    handleSqlTestCaseChange(
                      index,
                      "expectedColumns",
                      e.target.value,
                    )
                  }
                  placeholder="name, salary"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">
                  Expected Rows (JSON 2D array)
                </label>
                <textarea
                  value={testCase.expectedRows}
                  onChange={(e) =>
                    handleSqlTestCaseChange(
                      index,
                      "expectedRows",
                      e.target.value,
                    )
                  }
                  rows={4}
                  placeholder={'[["Aman", 60000], ["Vikas", 70000]]'}
                  className={`${inputClass} font-mono text-sm`}
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={testCase.orderMatters}
                  onChange={(e) =>
                    handleSqlTestCaseChange(
                      index,
                      "orderMatters",
                      e.target.checked,
                    )
                  }
                />
                Row order matters
              </label>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-white disabled:opacity-50"
      >
        {loading
          ? "Saving..."
          : initialData
            ? "Update Question"
            : "Save Question"}
      </button>
    </form>
  );
};

export default QuestionForm;
