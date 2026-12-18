
const SubmissionStats = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Total Submissions */}
      <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Total Submissions
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
          {stats.total}
        </h2>

        <p className="mt-2 text-xs text-[var(--text-muted)]">
          All student attempts
        </p>
      </div>

      {/* Accepted */}
      <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Accepted
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[var(--color-success)]">
          {stats.accepted}
        </h2>

        <p className="mt-2 text-xs text-[var(--text-muted)]">
          Successfully passed submissions
        </p>
      </div>

      {/* Failed */}
      <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Failed Submissions
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[var(--color-danger)]">
          {stats.failed}
        </h2>

        <p className="mt-2 text-xs text-[var(--text-muted)]">
          Attempts that need improvement
        </p>
      </div>

      {/* Acceptance Rate */}
      <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
        <p className="text-sm font-medium text-[var(--text-secondary)]">
          Acceptance Rate
        </p>

        <h2 className="mt-3 text-3xl font-bold text-[var(--color-primary)]">
          {stats.acceptanceRate}%
        </h2>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--bg-hover)]">
          <div
            className="h-full rounded-full bg-[var(--color-primary)] transition-all"
            style={{ width: `${stats.acceptanceRate}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default SubmissionStats;
