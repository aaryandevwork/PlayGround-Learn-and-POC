
const ExecutionDeck = ({
  input,
  setInput,
  output,
  isRunning,
  isSubmitting,
  submissionResult,
  submissionError,
}) => {
  const verdictStyles = {
    ACCEPTED: "border-emerald-200 bg-emerald-50 text-emerald-700",
    WRONG_ANSWER: "border-rose-200 bg-rose-50 text-rose-700",
    RUNTIME_ERROR: "border-orange-200 bg-orange-50 text-orange-700",
    TIME_LIMIT_EXCEEDED:
      "border-amber-200 bg-amber-50 text-amber-700",
  };

  const verdictLabels = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  };

  const resultStyle =
    verdictStyles[submissionResult?.verdict] || "";

  const panelStyle = {
    background: "var(--bg-surface)",
    border: "1px solid var(--border-default)",
    boxShadow: "var(--shadow-card)",
  };

  const panelHeaderStyle = {
    background: "var(--bg-muted)",
    borderBottom: "1px solid var(--border-default)",
  };

  return (
    <div
      className="h-[235px] w-full p-2.5 flex flex-row gap-2.5 overflow-hidden shrink-0"
      style={{
        background: "var(--bg-muted)",
        borderTop: "1px solid var(--border-default)",
      }}
    >
      {/* Custom Input */}
      <div
        className="w-1/3 min-w-[180px] flex flex-col h-full rounded-lg overflow-hidden"
        style={panelStyle}
      >
        <div
          className="px-3 py-1.5 flex items-center justify-between"
          style={panelHeaderStyle}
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

      {/* Output */}
      <div
        className="w-1/3 min-w-[180px] flex flex-col h-full rounded-lg overflow-hidden"
        style={panelStyle}
      >
        <div
          className="px-3 py-1.5 flex items-center justify-between"
          style={panelHeaderStyle}
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
            Output (stdout)
          </span>

          <span
            className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-medium border ${
              isRunning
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

      {/* Test Suites / Verdict */}
      <div
        className="w-1/3 min-w-[200px] flex flex-col h-full rounded-lg overflow-hidden"
        style={panelStyle}
      >
        <div
          className="px-3 py-1.5 flex items-center justify-between"
          style={panelHeaderStyle}
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide">
            Test Suites
          </span>

          {submissionResult && (
            <span
              className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold border ${resultStyle}`}
              style={
                !resultStyle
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
              <div className="font-semibold text-xs">
                Submission Failed
              </div>

              <p className="text-[11px] leading-snug">
                {submissionError}
              </p>
            </div>
          ) : submissionResult ? (
            <div
              className={`p-3 rounded-lg border space-y-1.5 ${resultStyle}`}
              style={
                !resultStyle
                  ? {
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-default)",
                      color: "var(--text-primary)",
                    }
                  : {}
              }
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
            <div
              className="p-3 rounded-lg text-center space-y-1"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
              }}
            >
              <p
                className="text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                No submission yet
              </p>

              <p
                className="text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                Click <strong>Submit</strong> to run hidden test cases.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutionDeck;
