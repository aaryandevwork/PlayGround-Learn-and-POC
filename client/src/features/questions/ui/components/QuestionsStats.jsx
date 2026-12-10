const QuestionsStats = ({
  totalQuestions,
  completed,
  attempted,
  loading = false,
}) => {
   const stats = [
    {
      label: "Total Questions",
      value: totalQuestions,
      description: "Available practice questions",
      symbol: "01",
    },
    {
      label: "Completed",
      value: completed,
      description: "Questions successfully solved",
      symbol: "02",
    },
    {
      label: "Attempted",
      value: attempted ?? 0,
      description: "Questions attempted but not solved",
      symbol: "03",
    },
  ];

  return (
    <section
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 mt-5"
      aria-label="Question statistics"
    >
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="min-w-0 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {stat.label}
              </p>

              <p className="mt-3 text-2xl font-bold tabular-nums text-[var(--text-primary)] sm:text-3xl">
                {loading ? "..." : (stat.value ?? "—")}
              </p>

              <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                {stat.description}
              </p>
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-xs font-bold text-[var(--color-primary)]">
              {stat.symbol}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
};

export default QuestionsStats;
