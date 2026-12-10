
const QuestionsError = ({ error }) => {
  return (
    <div
      className="rounded-xl border border-[var(--color-danger)] bg-[var(--bg-surface)] px-5 py-12 text-center"
      role="alert"
    >
      <h2 className="font-semibold text-[var(--color-danger)]">
        Couldn't load questions
      </h2>

      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        {error}
      </p>
    </div>
  );
};

export default QuestionsError;
