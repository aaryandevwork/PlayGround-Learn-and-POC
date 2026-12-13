
const EditorToolbar = ({
  isBusy,
  isRunning,
  isSubmitting,
  questionsLoading,
  question,
  handleReset,
  runCode,
  submitSolution,
}) => {
  return (
    <div className="h-11 px-4 bg-[#1E293B] flex items-center justify-between text-slate-200 border-b border-slate-800 shrink-0 select-none">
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
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded font-semibold text-xs text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer shadow-xs"
          style={{ background: "var(--color-primary)" }}
          onMouseEnter={(e) => {
            if (!e.currentTarget.disabled) {
              e.currentTarget.style.background =
                "var(--color-primary-hover)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--color-primary)";
          }}
        >
          <span>{isSubmitting ? "⏳" : "✓"}</span>
          <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
        </button>
      </div>
    </div>
  );
};

export default EditorToolbar;
