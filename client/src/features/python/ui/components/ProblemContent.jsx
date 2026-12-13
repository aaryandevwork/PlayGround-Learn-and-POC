
const ProblemContent = ({
  question,
  loading,
  error,
  activeTab,
  setInput,
}) => {
  return (
    <div
      className="flex-1 overflow-y-auto p-5 space-y-5 text-sm leading-relaxed"
      style={{ color: "var(--text-primary)" }}
    >
      {loading ? (
        <div className="space-y-3">
          <p
            className="text-xs font-mono"
            style={{ color: "var(--text-secondary)" }}
          >
            Loading question details...
          </p>

          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-4 rounded animate-pulse ${
                i === 2
                  ? "w-5/6"
                  : i === 3
                    ? "h-24 w-full"
                    : "w-full"
              }`}
              style={{ background: "var(--bg-hover)" }}
            />
          ))}
        </div>
      ) : error ? (
        <div
          className="p-4 rounded-lg"
          style={{
            background:
              "color-mix(in srgb, var(--color-danger) 8%, transparent)",
            border:
              "1px solid color-mix(in srgb, var(--color-danger) 30%, transparent)",
            color: "var(--color-danger)",
          }}
        >
          <h2 className="font-semibold text-sm">
            Could not load question
          </h2>
          <p className="mt-1 text-xs">{error}</p>
        </div>
      ) : question ? (
        <>
          {(activeTab === "Description" || activeTab === "Examples") && (
            <div className="whitespace-pre-wrap">
              {question.description}
            </div>
          )}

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
                      <strong style={{ color: "var(--text-secondary)" }}>
                        Input:{" "}
                      </strong>

                      <span className="text-emerald-600 whitespace-pre-wrap">
                        {example.input}
                      </span>
                    </div>

                    <div>
                      <strong style={{ color: "var(--text-secondary)" }}>
                        Output:{" "}
                      </strong>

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

          {question.constraints?.length > 0 && (
            <div
              className="p-3.5 rounded-lg space-y-2"
              style={{
                background: "var(--bg-muted)",
                border: "1px solid var(--border-default)",
              }}
            >
              <span className="text-xs font-semibold block">
                Constraints
              </span>

              <ul
                className="space-y-1.5 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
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

            <p
              className="text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              No{" "}
              <code
                className="font-mono px-1 rounded"
                style={{ color: "var(--text-primary)" }}
              >
                questionId
              </code>{" "}
              parameter was provided. Write and run any Python 3 code
              using Custom Input.
            </p>
          </div>

          <div
            className="rounded-lg p-3.5 space-y-1.5"
            style={{
              background: "var(--bg-muted)",
              border: "1px solid var(--border-default)",
            }}
          >
            <span className="font-mono text-xs font-bold">
              Sample Input
            </span>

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
  );
};

export default ProblemContent;
