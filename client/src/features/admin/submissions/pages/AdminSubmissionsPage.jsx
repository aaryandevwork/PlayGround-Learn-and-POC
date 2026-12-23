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
import SubmissionStats from "../components/SubmissionStats.jsx";
import SubmissionFilters from "../components/SubmissionFilters.jsx";
import SubmissionBulkActions from "../components/SubmissionBulkActions.jsx";
import SubmissionsTable from "../components/SubmissionsTable.jsx";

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
          <SubmissionStats stats={stats} />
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
          <SubmissionFilters
            searchTerm={searchTerm}
            languageFilter={languageFilter}
            verdictFilter={verdictFilter}
            dateFilter={dateFilter}
            newestFirst={newestFirst}
            submissionsCount={submissions.length}
            totalSubmissions={pagination.total}
            changeSearchTerm={changeSearchTerm}
            changeLanguageFilter={changeLanguageFilter}
            changeVerdictFilter={changeVerdictFilter}
            changeDateFilter={changeDateFilter}
            toggleSortOrder={toggleSortOrder}
            clearFilters={clearFilters}
          />
        )}

        {/* Delete Action Bar (between filter and table) */}
        <SubmissionBulkActions
          loading={loading}
          error={error}
          submissions={submissions}
          selectedIds={selectedIds}
          deleting={deleting}
          deleteSelected={deleteSelected}
          deleteError={deleteError}
        />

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

        <SubmissionsTable
          loading={loading}
          error={error}
          submissions={submissions}
          selectAllRef={selectAllRef}
          allSelected={allSelected}
          toggleSelectAll={toggleSelectAll}
          selectedIds={selectedIds}
          toggleSelectSubmission={toggleSelectSubmission}
          verdictStyles={verdictStyles}
          formatDate={formatDate}
          openCode={openCode}
          pagination={pagination}
          page={page}
          paginationItems={paginationItems}
          previousPage={previousPage}
          goToPage={goToPage}
          nextPage={nextPage}
        />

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
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          verdictStyles[selectedCode.verdict] ||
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

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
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
                      Points Awarded
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {selectedCode.pointsAwarded ?? 0}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                      For this submission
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
                      {(selectedCode.code || "")
                        .split("\n")
                        .map((line, index) => (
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
                            <span className="whitespace-pre">
                              {line || " "}
                            </span>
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
