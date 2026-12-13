
const difficultyBadge = (diff = "Easy") => {
  const d = diff.toLowerCase();

  if (d === "hard") {
    return "bg-rose-50 text-rose-600 border border-rose-200";
  }

  if (d === "medium") {
    return "bg-amber-50 text-amber-700 border border-amber-200";
  }

  return "bg-emerald-50 text-emerald-700 border border-emerald-200";
};

const ProblemHeader = ({
  questionId,
  question,
  loading,
  error,
}) => {
  return (
    <div
      className="px-5 py-3.5 flex flex-col gap-1.5 shrink-0"
      style={{
        background: "var(--bg-muted)",
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span
            className="px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider"
            style={{
              background: "var(--bg-hover)",
              color: "var(--color-primary)",
            }}
          >
            Python Track
          </span>

          {questionId && (
            <>
              <span style={{ color: "var(--border-strong)" }}>•</span>

              <span
                className="truncate max-w-[140px]"
                style={{ color: "var(--text-secondary)" }}
              >
                ID: {questionId}
              </span>
            </>
          )}
        </div>
      </div>

      {loading ? (
        <div
          className="h-7 w-48 animate-pulse rounded mt-1"
          style={{ background: "var(--bg-hover)" }}
        />
      ) : error ? (
        <h1
          className="text-lg font-bold"
          style={{ color: "var(--color-danger)" }}
        >
          Error Loading Problem
        </h1>
      ) : (
        <div className="flex items-baseline justify-between gap-2 mt-0.5">
          <h1 className="text-xl font-bold tracking-tight">
            {question ? question.title : "Python Interactive Sandbox"}
          </h1>

          {question?.difficulty && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold shrink-0 ${difficultyBadge(question.difficulty)}`}
            >
              {question.difficulty}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ProblemHeader;
