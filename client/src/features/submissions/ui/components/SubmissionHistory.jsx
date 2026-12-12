import {
  ArrowDownWideNarrow,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Search,
  X,
} from "lucide-react";
import useSubmissionHistory from "../../hooks/useSubmissionHistory";

const verdictStyles = {
  ACCEPTED: "bg-green-100 text-green-700",
  WRONG_ANSWER: "bg-red-100 text-red-700",
  RUNTIME_ERROR: "bg-orange-100 text-orange-700",
  TIME_LIMIT_EXCEEDED: "bg-yellow-100 text-yellow-700",
  OUTPUT_LIMIT_EXCEEDED: "bg-purple-100 text-purple-700",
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

export default function SubmissionHistory({ questionId }) {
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
    clearFilters,
    changeSearchTerm,
    changeLanguageFilter,
    changeVerdictFilter,
    changeDateFilter,
    toggleSortOrder,
    retry,
    goToPage,
    previousPage,
    nextPage,
    openCode,
    closeCode,
    copySelectedCode,
  } = useSubmissionHistory(questionId);
  const testCasePercentage =
    selectedCode?.totalTestCases > 0
      ? Math.round(
          (selectedCode.passedTestCases / selectedCode.totalTestCases) * 100,
        )
      : 0;
  const selectedLanguage =
    languageOptions.find(
      (option) => option.value === selectedCode?.language,
    )?.label || selectedCode?.language;

  return (
    <section className="space-y-5">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
              {questionId ? "Question Submissions" : "My Submissions"}
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Track your coding progress and review your previous attempts.
            </p>
          </div>

          {!questionId && (
            <div className="rounded bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              Keep practicing!
            </div>
          )}
        </div>

        {/* Statistics Cards */}
        {!questionId && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* Total Submissions */}
            <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Total Submissions
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900">
                {stats.total}
              </h2>

              <p className="mt-2 text-xs text-gray-400">All your attempts</p>
            </div>

            {/* Accepted */}
            <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">Accepted</p>

              <h2 className="mt-3 text-3xl font-bold text-green-600">
                {stats.accepted}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Successfully passed submissions
              </p>
            </div>

            {/* Failed */}
            <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Failed Submissions
              </p>

              <h2 className="mt-3 text-3xl font-bold text-red-600">
                {stats.failed}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Attempts that need improvement
              </p>
            </div>

            {/* Acceptance Rate */}
            <div className="rounded-md border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Acceptance Rate
              </p>

              <h2 className="mt-3 text-3xl font-bold text-indigo-600">
                {stats.acceptanceRate}%
              </h2>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${stats.acceptanceRate}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {loading && (
        <p className="py-8 text-center text-gray-500">Loading submissions...</p>
      )}

      {!loading && error && (
        <div className="rounded border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
          <button
            onClick={retry}
            className="ml-2 underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* filteration section */}
      {!error && stats.total > 0 && (
        <div className="space-y-2 rounded-md bg-white p-3 shadow-sm sm:p-4">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded bg-indigo-50 px-3 py-2 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500">
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-gray-500"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => changeSearchTerm(event.target.value)}
                placeholder="Search by problem title, #ID, verdict, or test cases..."
                aria-label="Search submissions"
                className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
              />
              <kbd className="hidden rounded bg-indigo-100 px-1.5 py-0.5 text-xs text-gray-600 sm:inline">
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
                  className="w-full cursor-pointer appearance-none rounded bg-indigo-50 py-2 pl-3 pr-9 text-sm text-gray-800 outline-none transition hover:bg-indigo-100 focus:ring-2 focus:ring-indigo-500"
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
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600"
                />
              </label>

              <label className="relative min-w-[150px] flex-1 sm:flex-initial">
                <span className="sr-only">Filter by verdict</span>
                <select
                  value={verdictFilter}
                  onChange={(event) => changeVerdictFilter(event.target.value)}
                  className="w-full cursor-pointer appearance-none rounded bg-indigo-50 py-2 pl-3 pr-9 text-sm text-gray-800 outline-none transition hover:bg-indigo-100 focus:ring-2 focus:ring-indigo-500"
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
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600"
                />
              </label>

              <label className="relative min-w-[130px] flex-1 sm:flex-initial">
                <span className="sr-only">Filter by date</span>
                <select
                  value={dateFilter}
                  onChange={(event) => changeDateFilter(event.target.value)}
                  className="w-full cursor-pointer appearance-none rounded bg-indigo-50 py-2 pl-3 pr-9 text-sm text-gray-800 outline-none transition hover:bg-indigo-100 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="7">Last 7 Days</option>
                  <option value="30">Last 30 Days</option>
                  <option value="all">All Time</option>
                </select>
                <CalendarDays
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600"
                />
              </label>

              <button
                type="button"
                onClick={toggleSortOrder}
                title="Toggle sort direction"
                aria-label={`Sort by date, ${newestFirst ? "newest" : "oldest"} first`}
                className="flex items-center justify-center gap-1.5 rounded bg-indigo-50 px-3 py-2 text-sm text-gray-800 transition hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <ArrowDownWideNarrow aria-hidden="true" className="h-4 w-4" />
                <span>{newestFirst ? "Newest" : "Oldest"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-gray-600">
            <div className="flex flex-wrap items-center gap-2">
              <span>Active Filters:</span>
              <span className="rounded bg-indigo-50 px-2 py-0.5 text-gray-700">
                Status:{" "}
                {verdictFilter === "all"
                  ? "All"
                  : verdictOptions.find(
                      (option) => option.value === verdictFilter,
                    )?.label}
              </span>
              <span className="rounded bg-indigo-50 px-2 py-0.5 text-gray-700">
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
                className="ml-1 text-indigo-700 hover:underline"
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

      {!loading && !error && stats.total === 0 && (
        <div className="rounded border border-gray-200 p-8 text-center">
          <p className="font-medium text-gray-800">No submissions yet</p>
          <p className="mt-1 text-sm text-gray-500">
            Your submitted solutions will appear here.
          </p>
        </div>
      )}

      {!loading && !error && stats.total > 0 && submissions.length === 0 && (
        <div className="rounded border border-gray-200 bg-white p-8 text-center">
          <p className="font-medium text-gray-800">
            No submissions match these filters
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Try changing or clearing the selected filters.
          </p>
        </div>
      )}

      {!loading && !error && submissions.length > 0 && (
        <>
          <div className="overflow-hidden rounded-md bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-indigo-50 text-xs uppercase tracking-wide text-gray-600">
                  <tr>
                    {!questionId && (
                      <th className="whitespace-nowrap px-4 py-3 font-semibold">
                        Question
                      </th>
                    )}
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

                <tbody className="divide-y divide-indigo-50 text-gray-800">
                  {submissions.map((submission) => (
                    <tr
                      key={submission._id}
                      className="group transition-colors hover:bg-indigo-50/60"
                    >
                      {!questionId && (
                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-gray-900">
                          {submission.question?.title || "Deleted question"}
                        </td>
                      )}

                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className="inline-flex items-center rounded bg-indigo-50 px-2 py-1 text-xs font-medium uppercase text-indigo-800">
                          {submission.language}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                            verdictStyles[submission.verdict] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {submission.verdict.replaceAll("_", " ")}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium text-gray-600">
                        {submission.passedTestCases}/{submission.totalTestCases}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-500">
                        {formatDate(submission.createdAt)}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <button
                          onClick={() => openCode(submission)}
                          className="group/button inline-flex items-center gap-1 rounded bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                        >
                          View Code
                          <ChevronRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover/button:translate-x-0.5"
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-indigo-50 bg-white p-4 text-sm text-gray-600 sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span>Rows per page:</span>
                <select
                  aria-label="Rows per page"
                  value="10"
                  disabled
                  className="rounded bg-indigo-50 px-2 py-1 text-xs text-gray-700 outline-none disabled:cursor-default disabled:opacity-100"
                >
                  <option value="10">10</option>
                </select>
                <span className="text-gray-300">|</span>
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
                  className="flex h-8 w-8 items-center justify-center rounded bg-indigo-50 text-gray-500 transition hover:bg-indigo-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40"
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
                      className={`flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${
                        page === item
                          ? "bg-indigo-600 font-semibold text-white shadow-sm"
                          : "bg-indigo-50 text-gray-800 hover:bg-indigo-100"
                      }`}
                    >
                      {item}
                    </button>
                  ) : (
                    <span key={item} className="px-1 text-gray-400">
                      ...
                    </span>
                  ),
                )}

                <button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={nextPage}
                  aria-label="Next page"
                  className="flex h-8 w-8 items-center justify-center rounded bg-indigo-50 text-gray-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {selectedCode && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-sm"
          onClick={closeCode}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-detail-title"
            className="flex h-full w-full max-w-3xl flex-col bg-[#faf8ff] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-3 border-b border-indigo-100 bg-white px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-700">
                  <Code2 aria-hidden="true" className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      id="submission-detail-title"
                      className="font-mono text-xs font-semibold text-gray-900"
                    >
                      Submission {String(selectedCode._id)}
                    </h2>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        verdictStyles[selectedCode.verdict] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {selectedCode.verdict.replaceAll("_", " ")}
                    </span>
                  </div>
                  <p className="truncate text-sm font-medium text-gray-600">
                    {selectedCode.question?.title || "Submission details"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={copySelectedCode}
                  className="inline-flex items-center gap-1.5 rounded bg-indigo-50 px-2.5 py-2 text-xs font-medium text-gray-700 transition hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {codeCopied ? (
                    <Check aria-hidden="true" className="h-4 w-4 text-green-700" />
                  ) : (
                    <Copy aria-hidden="true" className="h-4 w-4" />
                  )}
                  <span>{codeCopied ? "Copied" : "Copy Code"}</span>
                </button>
                <button
                  type="button"
                  onClick={closeCode}
                  aria-label="Close submission details"
                  className="flex h-9 w-9 items-center justify-center rounded text-gray-500 transition hover:bg-indigo-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
              {clipboardError && (
                <p
                  role="alert"
                  className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                  {clipboardError}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-[11px] text-gray-500">Language</p>
                  <p className="mt-1 text-sm font-semibold text-indigo-700">
                    {selectedLanguage}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-400">
                    {selectedCode.language.toUpperCase()}
                  </p>
                </div>

                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-[11px] text-gray-500">Verdict</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">
                    {selectedCode.verdict.replaceAll("_", " ")}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-400">
                    Submission result
                  </p>
                </div>

                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-[11px] text-gray-500">Test Cases</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    {selectedCode.passedTestCases} /{" "}
                    {selectedCode.totalTestCases} Passed
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-700">
                    {testCasePercentage}% passed
                  </p>
                </div>

                <div className="rounded bg-white p-3 shadow-sm">
                  <p className="text-[11px] text-gray-500">Submitted</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">
                    {formatDate(selectedCode.createdAt)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-400">
                    {selectedCode.attemptNumber
                      ? `Attempt ${selectedCode.attemptNumber}`
                      : "Submission history"}
                  </p>
                </div>
              </div>

              <section className="overflow-hidden rounded-md bg-[#0f172a] text-slate-100 shadow-md">
                <div className="flex items-center justify-between bg-[#1e293b] px-4 py-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                    <span className="ml-2 text-slate-400">
                      {selectedCode.language === "sql"
                        ? "solution.sql"
                        : "solution.py"}
                    </span>
                  </div>
                  <span className="text-slate-400">UTF-8 · LF</span>
                </div>

                <pre className="max-h-[55vh] overflow-auto py-3 font-mono text-xs leading-6">
                  <code>
                    {selectedCode.code.split("\n").map((line, index) => (
                      <span
                        key={index}
                        className="grid min-w-max grid-cols-[3rem_minmax(0,1fr)] px-4 hover:bg-slate-800/50"
                      >
                        <span
                          aria-hidden="true"
                          className="select-none pr-4 text-right text-slate-500"
                        >
                          {index + 1}
                        </span>
                        <span className="whitespace-pre">{line || " "}</span>
                      </span>
                    ))}
                  </code>
                </pre>
              </section>

              <section className="space-y-3 rounded-md bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Test Suite Assertion Results
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Aggregate results for this submission
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                    <CheckCheck aria-hidden="true" className="h-4 w-4" />
                    {selectedCode.passedTestCases} /{" "}
                    {selectedCode.totalTestCases} Passed
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-indigo-50">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${testCasePercentage}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 text-xs text-gray-500">
                  <span>{testCasePercentage}% of test cases passed</span>
                  <span>
                    {selectedCode.totalTestCases -
                      selectedCode.passedTestCases}{" "}
                    not passed
                  </span>
                </div>

                <p className="rounded bg-indigo-50 px-3 py-2 text-xs text-gray-600">
                  Individual test inputs and outputs are not included in this
                  submission record.
                </p>
              </section>
            </div>

            <footer className="flex items-center justify-between gap-3 border-t border-indigo-100 bg-white px-4 py-3 sm:px-5">
              <span className="text-xs text-gray-500">
                Submission details
              </span>
              <button
                type="button"
                onClick={closeCode}
                className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Close Panel
              </button>
            </footer>
          </aside>
        </div>
      )}
    </section>
  );
}
