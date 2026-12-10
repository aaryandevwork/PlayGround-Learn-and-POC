
import { Search, FilterX } from "lucide-react";

const QuestionsFilters = ({
  search,
  setSearch,
  type,
  setType,
  difficulty,
  setDifficulty,
  status,
  setStatus,
  resetFilters,
  questionCount,
}) => {
  const languageOptions = [
    { label: "All Languages", value: "" },
    { label: "Python", value: "python" },
    { label: "SQL", value: "sql" },
  ];

  const difficultyOptions = [
    { label: "All", value: "" },
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ];

  const statusOptions = [
    { label: "All Status", value: "" },
    { label: "Solved", value: "solved" },
    { label: "Attempted", value: "attempted" },
    { label: "Not Started", value: "not-started" },
  ];

  const renderSlider = (options, value, onChange) => (
    <div className="flex w-full items-center gap-1 overflow-x-auto rounded-lg bg-[var(--bg-muted)] p-1 sm:w-auto">
      {options.map((item) => (
        <button
          key={item.value || item.label}
          type="button"
          onClick={() => onChange(item.value)}
          aria-pressed={value === item.value}
          className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition sm:text-sm ${
            value === item.value
              ? "bg-[var(--bg-surface)] text-[var(--color-primary)] shadow-sm"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  return (
    <section className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by problem title or description..."
              className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] py-3 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>

          {/* Language */}
          {renderSlider(languageOptions, type, setType)}
        </div>

        {/* Difficulty and Status */}
        <div className="flex flex-col gap-4 border-t border-[var(--border-default)] pt-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="w-24 shrink-0 font-medium text-[var(--text-muted)]">
                Difficulty
              </span>
              {renderSlider(difficultyOptions, difficulty, setDifficulty)}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="w-24 shrink-0 font-medium text-[var(--text-muted)]">
                Progress
              </span>
              {renderSlider(statusOptions, status, setStatus)}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-default)] pt-3">
            <span className="text-xs text-[var(--text-muted)]">
              Showing{" "}
              <strong className="text-[var(--text-primary)]">
                {questionCount}
              </strong>{" "}
              questions
            </span>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] transition hover:opacity-75"
            >
              <FilterX size={16} />
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuestionsFilters;
