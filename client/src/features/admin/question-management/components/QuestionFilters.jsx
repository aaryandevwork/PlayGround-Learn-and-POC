
import { Search, FilterX } from "lucide-react";

const QuestionFilters = ({
  search,
  onSearchChange,
  type,
  onTypeChange,
  difficulty,
  onDifficultyChange,
  status,
  onStatusChange,
  resetFilters,
  questionCount,
}) => {
  const typeOptions = [
    { label: "All Types", value: "" },
    { label: "Python", value: "python" },
    { label: "SQL", value: "sql" },
  ];

  const difficultyOptions = [
    { label: "All Difficulties", value: "" },
    { label: "Easy", value: "easy" },
    { label: "Medium", value: "medium" },
    { label: "Hard", value: "hard" },
  ];

  const statusOptions = [
    { label: "All Status", value: "" },
    { label: "Published", value: "published" },
    { label: "Draft", value: "draft" },
  ];

  const renderSlider = (options, value, onChange) => (
    <div className="flex w-full items-center gap-1 overflow-x-auto rounded bg-[var(--bg-muted)] p-1 sm:w-auto">
      {options.map((item) => (
        <button
          key={item.value || item.label}
          type="button"
          onClick={() => onChange(item.value)}
          aria-pressed={value === item.value}
          className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${value === item.value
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
    <section className="rounded border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
      <div className="flex flex-col gap-4">

        {/* Search and Type */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded border border-[var(--input-border)] bg-[var(--bg-muted)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            />
          </div>

          {/* Type Filter */}
          {renderSlider(typeOptions, type, onTypeChange)}
        </div>

        {/* Difficulty and Status */}
        <div className="flex flex-col gap-4 border-t border-[var(--border-default)] pt-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

            {/* Difficulty */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="w-24 shrink-0 text-sm font-medium text-[var(--text-muted)]">
                Difficulty
              </span>

              {renderSlider(
                difficultyOptions,
                difficulty,
                onDifficultyChange
              )}
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <span className="w-24 shrink-0 text-sm font-medium text-[var(--text-muted)]">
                Status
              </span>

              {renderSlider(
                statusOptions,
                status,
                onStatusChange
              )}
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

export default QuestionFilters;
