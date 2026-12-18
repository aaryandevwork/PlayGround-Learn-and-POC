import { useEffect, useRef } from "react";
import {
  ArrowDownWideNarrow,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Search,
  Trash2,
  X,
} from "lucide-react";
import useAdminSubmissions from "../hooks/useAdminSubmissions.js";

const verdictStyles = {
  ACCEPTED: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
  WRONG_ANSWER: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
  RUNTIME_ERROR: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  TIME_LIMIT_EXCEEDED:
    "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  OUTPUT_LIMIT_EXCEEDED:
    "bg-[var(--bg-info-subtle)] text-[var(--color-secondary)]",
};

const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", {
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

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

export default function AdminSubmissionsPage() {
  const {
    submissions,
    pagination,
    page,
    loading,
    error,
    selectedCode,
    codeCopied,
    clipboardError,
    stats,
    searchTerm,
    languageFilter,
    verdictFilter,
    dateFilter,
    newestFirst,
    paginationItems,
    selectedIds,
    allSelected,
    deleting,
    deleteError,
    clearFilters,
    changeSearchTerm,
    changeLanguageFilter,
    changeVerdictFilter,
    changeDateFilter,
    toggleSortOrder,
    toggleSelectSubmission,
    toggleSelectAll,
    deleteSelected,
    retry,
    goToPage,
    previousPage,
    nextPage,
    openCode,
    closeCode,
    copySelectedCode,
  } = useAdminSubmissions();

  const selectAllRef = useRef(null);

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate =
        selectedIds.length > 0 && !allSelected;
    }
  }, [selectedIds.length, allSelected]);

  const testCasePercentage =
    selectedCode?.totalTestCases > 0
      ? Math.round(
        (selectedCode.passedTestCases / selectedCode.totalTestCases) * 100,
      )
      : 0;

  const selectedLanguage =
    languageOptions.find((option) => option.value === selectedCode?.language)
      ?.label || selectedCode?.language;

  return (
    <main className="mx-auto max-w-7xl p-4 md:p-8">
      <section className="space-y-5">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
                Submissions
              </h1>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Monitor and review student submissions across the platform.
              </p>
            </div>

            <div className="rounded bg-[var(--bg-muted)] px-4 py-2 text-sm font-medium text-[var(--color-primary)]">
              Admin Monitor
            </div>
          </div>

          {/* Statistics Cards */}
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
        </div>

        {loading && (
          <p className="py-8 text-center text-[var(--text-secondary)]">
            Loading submissions...
          </p>
        )}

        {!loading && error && (
          <div className="rounded border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-[var(--color-danger)]">
            {error}
            <button onClick={retry} className="ml-2 underline">
              Retry
            </button>
          </div>
        )}

        {/* Filter Section */}
        {!error && stats.total > 0 && (
          <div className="space-y-2 rounded-md bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)] sm:p-4">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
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
                Showing {submissions.length} of {pagination.total} matching
                submissions
              </span>
            </div>
          </div>
        )}

        {/* Delete Action Bar (between filter and table) */}
        {!loading && !error && submissions.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--shadow-card)]">
            <div className="text-sm text-[var(--text-secondary)]">
              {selectedIds.length > 0 ? (
                <span>
                  <strong className="text-[var(--text-primary)]">
                    {selectedIds.length}
                  </strong>{" "}
                  submission(s) selected
                </span>
              ) : (
                <span>Select submissions from the table to delete</span>
              )}
            </div>

            <button
              type="button"
              onClick={deleteSelected}
              disabled={selectedIds.length === 0 || deleting}
              className="inline-flex items-center gap-2 rounded bg-[var(--color-danger)] px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--color-danger)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 aria-hidden="true" className="h-4 w-4" />
              <span>
                {deleting
                  ? "Deleting..."
                  : `Delete Selected${selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}`}
              </span>
            </button>
          </div>
        )}

        {deleteError && (
          <div className="rounded border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] px-4 py-3 text-sm text-[var(--color-danger)]">
            {deleteError}
          </div>
        )}

        {!loading && !error && stats.total === 0 && (
          <div className="rounded border border-[var(--border-default)] p-8 text-center">
            <p className="font-medium text-[var(--text-primary)]">
              No submissions yet
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Student submissions will appear here.
            </p>
          </div>
        )}

        {!loading && !error && stats.total > 0 && submissions.length === 0 && (
          <div className="rounded border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-medium text-[var(--text-primary)]">
              No submissions match these filters
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Try changing or clearing the selected filters.
            </p>
          </div>
        )}

        {!loading && !error && submissions.length > 0 && (
          <div className="overflow-hidden rounded-md bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead className="bg-[var(--bg-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                  <tr>
                    <th className="w-10 px-4 py-3">
                      <input
                        ref={selectAllRef}
                        type="checkbox"
                        checked={allSelected}
                        onChange={toggleSelectAll}
                        aria-label="Select all submissions on this page"
                        className="h-4 w-4 cursor-pointer rounded border-[var(--border-default)] accent-[var(--color-primary)]"
                      />
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Student
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Question
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Submission ID
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Language
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Verdict
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Test Cases
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold">
                      Submitted
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-right font-semibold">
                      Code
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[var(--border-default)] text-[var(--text-primary)]">
                  {submissions.map((submission) => {
                    const isSelected = selectedIds.includes(submission._id);

                    return (
                      <tr
                        key={submission._id}
                        className={`group transition-colors hover:bg-[var(--bg-hover)] ${isSelected ? "bg-[var(--bg-muted)]/60" : ""
                          }`}
                      >
                        <td className="px-4 py-3.5">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() =>
                              toggleSelectSubmission(submission._id)
                            }
                            aria-label={`Select submission ${submission._id}`}
                            className="h-4 w-4 cursor-pointer rounded border-[var(--border-default)] accent-[var(--color-primary)]"
                          />
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5">
                          <div className="font-semibold text-[var(--text-primary)]">
                            {submission.user?.name || "Unknown"}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            {submission.user?.email || "-"}
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-[var(--text-primary)]">
                          {submission.question?.title || "Deleted question"}
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className="inline-flex rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                            SUB-
                            {String(submission.submissionNumber ?? 0).padStart(
                              6,
                              "0",
                            )}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className="inline-flex items-center rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-medium uppercase text-[var(--color-primary)]">
                            {submission.language}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span
                            className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${verdictStyles[submission.verdict] ||
                              "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                              }`}
                          >
                            {submission.verdict?.replaceAll("_", " ")}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium text-[var(--text-secondary)]">
                          {submission.passedTestCases}/
                          {submission.totalTestCases}
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[var(--text-secondary)]">
                          {formatDate(submission.createdAt)}
                        </td>

                        <td className="whitespace-nowrap px-4 py-3.5 text-right">
                          <button
                            onClick={() => openCode(submission)}
                            className="group/button inline-flex items-center gap-1 rounded bg-[var(--color-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--button-primary-text)] shadow-[var(--shadow-card)] transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-1 focus:ring-offset-[var(--bg-surface)]"
                          >
                            View Code
                            <ChevronRight
                              aria-hidden="true"
                              className="h-4 w-4 transition-transform group-hover/button:translate-x-0.5"
                            />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border-default)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-secondary)] sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span>Rows per page:</span>
                <select
                  aria-label="Rows per page"
                  value="10"
                  disabled
                  className="rounded bg-[var(--bg-muted)] px-2 py-1 text-xs text-[var(--text-secondary)] outline-none disabled:cursor-default disabled:opacity-100"
                >
                  <option value="10">10</option>
                </select>
                <span className="text-[var(--border-strong)]">|</span>
                <span>
                  Showing {pagination.total === 0 ? 0 : (page - 1) * 10 + 1}–
                  {Math.min(page * 10, pagination.total)} of {pagination.total}{" "}
                  submissions
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={previousPage}
                  aria-label="Previous page"
                  className="flex h-8 w-8 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>

                {paginationItems.map((item) =>
                  typeof item === "number" ? (
                    <button
                      key={item}
                      type="button"
                      disabled={page === item}
                      onClick={() => goToPage(item)}
                      aria-label={`Page ${item}`}
                      aria-current={page === item ? "page" : undefined}
                      className={`flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${page === item
                        ? "bg-[var(--color-primary)] font-semibold text-[var(--button-primary-text)] shadow-[var(--shadow-card)]"
                        : "bg-[var(--bg-muted)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                        }`}
                    >
                      {item}
                    </button>
                  ) : (
                    <span key={item} className="px-1 text-[var(--text-muted)]">
                      ...
                    </span>
                  ),
                )}

                <button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={nextPage}
                  aria-label="Next page"
                  className="flex h-8 w-8 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {selectedCode && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-[var(--bg-overlay)] backdrop-blur-sm"
            onClick={closeCode}
          >
            <aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-submission-detail-title"
              className="flex h-full w-full max-w-3xl flex-col bg-[var(--bg-app)] shadow-[var(--shadow-dropdown)]"
              onClick={(event) => event.stopPropagation()}
            >
              <header className="flex items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--color-primary)]">
                    <Code2 aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        id="admin-submission-detail-title"
                        className="font-mono text-xs font-semibold text-[var(--text-primary)]"
                      >
                        Submission {String(selectedCode._id)}
                      </h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${verdictStyles[selectedCode.verdict] ||
                          "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                          }`}
                      >
                        {selectedCode.verdict?.replaceAll("_", " ")}
                      </span>
                    </div>
                    <p className="truncate text-sm font-medium text-[var(--text-secondary)]">
                      {selectedCode.question?.title || "Submission details"}{" "}
                      {selectedCode.user?.name
                        ? `• ${selectedCode.user.name}`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={copySelectedCode}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--bg-muted)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                  >
                    {codeCopied ? (
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--color-success)]"
                      />
                    ) : (
                      <Copy aria-hidden="true" className="h-4 w-4" />
                    )}
                    <span>{codeCopied ? "Copied" : "Copy Code"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeCode}
                    aria-label="Close submission details"
                    className="flex h-9 w-9 items-center justify-center rounded text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
                  >
                    <X aria-hidden="true" className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                {clipboardError && (
                  <p
                    role="alert"
                    className="rounded border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] px-3 py-2 text-sm text-[var(--color-danger)]"
                  >
                    {clipboardError}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]">
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Language
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                      {selectedLanguage}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                      {selectedCode.language?.toUpperCase()}
                    </p>
                  </div>

                  <div className="rounded bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]">
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Verdict
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {selectedCode.verdict?.replaceAll("_", " ")}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                      Submission result
                    </p>
                  </div>

                  <div className="rounded bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]">
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Test Cases
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-success)]">
                      {selectedCode.passedTestCases} /{" "}
                      {selectedCode.totalTestCases} Passed
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--color-success)]">
                      {testCasePercentage}% passed
                    </p>
                  </div>

                  <div className="rounded bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]">
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Submitted
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {formatDate(selectedCode.createdAt)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                      {selectedCode.user?.email || "Student submission"}
                    </p>
                  </div>
                </div>

                <section className="overflow-hidden rounded-md bg-[var(--bg-code-editor)] text-[var(--text-code-editor)] shadow-[var(--shadow-dropdown)]">
                  <div className="flex items-center justify-between bg-[var(--bg-code-editor-header)] px-4 py-2 text-xs text-[var(--text-code-muted)]">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
                      <span className="ml-2 text-[var(--text-code-muted)]">
                        {selectedCode.language === "sql"
                          ? "solution.sql"
                          : "solution.py"}
                      </span>
                    </div>
                    <span className="text-[var(--text-code-muted)]">
                      UTF-8 · LF
                    </span>
                  </div>

                  <pre className="max-h-[55vh] overflow-auto py-3 font-mono text-xs leading-6">
                    <code>
                      {(selectedCode.code || "").split("\n").map((line, index) => (
                        <span
                          key={index}
                          className="grid min-w-max grid-cols-[3rem_minmax(0,1fr)] px-4 hover:bg-[var(--bg-code-editor-hover)]"
                        >
                          <span
                            aria-hidden="true"
                            className="select-none pr-4 text-right text-[var(--text-code-muted)]"
                          >
                            {index + 1}
                          </span>
                          <span className="whitespace-pre">{line || " "}</span>
                        </span>
                      ))}
                    </code>
                  </pre>
                </section>

                <section className="space-y-3 rounded-md bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        Test Suite Assertion Results
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        Aggregate results for this submission
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded bg-[var(--bg-success-subtle)] px-2 py-1 text-xs font-medium text-[var(--color-success)]">
                      <CheckCheck aria-hidden="true" className="h-4 w-4" />
                      {selectedCode.passedTestCases} /{" "}
                      {selectedCode.totalTestCases} Passed
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-success)] transition-all"
                      style={{ width: `${testCasePercentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
                    <span>{testCasePercentage}% of test cases passed</span>
                    <span>
                      {selectedCode.totalTestCases -
                        selectedCode.passedTestCases}{" "}
                      not passed
                    </span>
                  </div>

                  <p className="rounded bg-[var(--bg-muted)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                    Individual test inputs and outputs are not included in this
                    submission record.
                  </p>
                </section>
              </div>

              <footer className="flex items-center justify-between gap-3 border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
                <span className="text-xs text-[var(--text-secondary)]">
                  Submission details
                </span>
                <button
                  type="button"
                  onClick={closeCode}
                  className="rounded bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)] focus:ring-offset-2 focus:ring-offset-[var(--bg-surface)]"
                >
                  Close Panel
                </button>
              </footer>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
