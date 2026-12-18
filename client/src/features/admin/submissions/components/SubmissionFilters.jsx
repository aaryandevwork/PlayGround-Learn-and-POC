
import {
  ArrowDownWideNarrow,
  CalendarDays,
  ChevronDown,
  Search,
} from "lucide-react";

const languageOptions = [
  { value: "sql", label: "PostgreSQL 16.2" },
  { value: "python", label: "Python 3.12" },
];

const verdictOptions = [
  { value: "ACCEPTED", label: "Accepted (AC)" },
  { value: "WRONG_ANSWER", label: "Wrong Answer (WA)" },
  { value: "RUNTIME_ERROR", label: "Runtime Error (RE)" },
  { value: "TIME_LIMIT_EXCEEDED", label: "Time Limit (TLE)" },
  { value: "OUTPUT_LIMIT_EXCEEDED", label: "Output Limit (OLE)" },
];

const SubmissionFilters = ({
  searchTerm,
  languageFilter,
  verdictFilter,
  dateFilter,
  newestFirst,
  submissionsCount,
  totalSubmissions,
  changeSearchTerm,
  changeLanguageFilter,
  changeVerdictFilter,
  changeDateFilter,
  toggleSortOrder,
  clearFilters,
}) => {
  return (
    <div className="space-y-2 rounded-md bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)] sm:p-4">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded bg-[var(--bg-muted)] px-3 py-2 transition focus-within:bg-[var(--bg-surface)] focus-within:ring-2 focus-within:ring-[var(--focus-ring)]">
          <Search
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--text-secondary)]"
          />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => changeSearchTerm(event.target.value)}
            placeholder="Search by student, problem title, #ID, verdict, or test cases..."
            aria-label="Search submissions"
            className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
          />

          <kbd className="hidden rounded bg-[var(--bg-info-subtle)] px-1.5 py-0.5 text-xs text-[var(--text-secondary)] sm:inline">
            ⌘K
          </kbd>
        </label>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          {/* Language Filter */}
          <label className="relative min-w-[140px] flex-1 sm:flex-initial">
            <span className="sr-only">Filter by language</span>

            <select
              value={languageFilter}
              onChange={(event) =>
                changeLanguageFilter(event.target.value)
              }
              className="w-full cursor-pointer appearance-none rounded bg-[var(--bg-muted)] py-2 pl-3 pr-9 text-sm text-[var(--text-primary)] outline-none transition hover:bg-[var(--bg-hover)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="all">All Languages</option>

              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            />
          </label>

          {/* Verdict Filter */}
          <label className="relative min-w-[150px] flex-1 sm:flex-initial">
            <span className="sr-only">Filter by verdict</span>

            <select
              value={verdictFilter}
              onChange={(event) =>
                changeVerdictFilter(event.target.value)
              }
              className="w-full cursor-pointer appearance-none rounded bg-[var(--bg-muted)] py-2 pl-3 pr-9 text-sm text-[var(--text-primary)] outline-none transition hover:bg-[var(--bg-hover)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="all">All Verdicts</option>

              {verdictOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            />
          </label>

          {/* Date Filter */}
          <label className="relative min-w-[130px] flex-1 sm:flex-initial">
            <span className="sr-only">Filter by date</span>

            <select
              value={dateFilter}
              onChange={(event) => changeDateFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded bg-[var(--bg-muted)] py-2 pl-3 pr-9 text-sm text-[var(--text-primary)] outline-none transition hover:bg-[var(--bg-hover)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="all">All Time</option>
            </select>

            <CalendarDays
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            />
          </label>

          {/* Sort */}
          <button
            type="button"
            onClick={toggleSortOrder}
            title="Toggle sort direction"
            aria-label={`Sort by date, ${newestFirst ? "newest" : "oldest"} first`}
            className="flex items-center justify-center gap-1.5 rounded bg-[var(--bg-muted)] px-3 py-2 text-sm text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <ArrowDownWideNarrow aria-hidden="true" className="h-4 w-4" />
            <span>{newestFirst ? "Newest" : "Oldest"}</span>
          </button>
        </div>
      </div>

      {/* Active Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          <span>Active Filters:</span>

          <span className="rounded bg-[var(--bg-muted)] px-2 py-0.5 text-[var(--text-secondary)]">
            Status:{" "}
            {verdictFilter === "all"
              ? "All"
              : verdictOptions.find(
                  (option) => option.value === verdictFilter,
                )?.label}
          </span>

          <span className="rounded bg-[var(--bg-muted)] px-2 py-0.5 text-[var(--text-secondary)]">
            Language:{" "}
            {languageFilter === "all"
              ? "All"
              : languageOptions.find(
                  (option) => option.value === languageFilter,
                )?.label}
          </span>

          <button
            type="button"
            onClick={clearFilters}
            className="ml-1 text-[var(--color-primary)] hover:underline"
          >
            Clear all
          </button>
        </div>

        <span>
          Showing {submissionsCount} of {totalSubmissions} matching
          submissions
        </span>
      </div>
    </div>
  );
};

export default SubmissionFilters;
