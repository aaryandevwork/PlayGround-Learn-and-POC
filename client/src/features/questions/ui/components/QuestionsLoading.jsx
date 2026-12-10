
const QuestionsLoading = () => {
  return (
    <div
      className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]"
      role="status"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--bg-muted)] border-t-[var(--color-primary)]" />

      <p className="text-sm text-[var(--text-secondary)]">
        Loading questions...
      </p>
    </div>
  );
};

export default QuestionsLoading;
