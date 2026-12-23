export default function SubmissionHistoryHeader({ questionId, stats }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
            {questionId ? "Question Submissions" : "My Submissions"}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Track your coding progress and review your previous attempts.
          </p>
        </div>

        {!questionId && (
          <div className="rounded bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--color-primary)]">
            Keep practicing!
          </div>
        )}
      </div>

      {!questionId && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              Total Submissions
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
              {stats.total}
            </h2>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              All your attempts
            </p>
          </div>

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
      )}
    </div>
  );
}
