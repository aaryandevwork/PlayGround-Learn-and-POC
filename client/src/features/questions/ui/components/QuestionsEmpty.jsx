
import { Code2 } from "lucide-react";

const QuestionsEmpty = ({ resetFilters }) => {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--bg-muted)] text-[var(--color-primary)]">
        <Code2 size={26} />
      </div>

      <h2 className="mt-4 text-lg font-semibold">
        No questions found
      </h2>

      <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
        Try changing your search or filters to find questions.
      </p>

      <button
        type="button"
        onClick={resetFilters}
        className="mt-5 rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--button-primary-text)] hover:bg-[var(--color-primary-hover)]"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default QuestionsEmpty;
