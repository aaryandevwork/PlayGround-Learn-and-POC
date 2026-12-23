
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SubmissionsTable({
  loading,
  error,
  submissions,
  selectAllRef,
  allSelected,
  toggleSelectAll,
  selectedIds,
  toggleSelectSubmission,
  verdictStyles,
  formatDate,
  openCode,
  pagination,
  page,
  paginationItems,
  previousPage,
  goToPage,
  nextPage,
}) {
  return (
    <>
    {!loading && !error && submissions.length > 0 && (
      <div className="overflow-hidden rounded-md bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead className="bg-[var(--bg-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
              <tr>
                <th className="w-10 px-2 py-3">
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all submissions on this page"
                    className="h-4 w-4 cursor-pointer rounded border-[var(--border-default)] accent-[var(--color-primary)]"
                  />
                </th>
                <th className="whitespace-nowrap px-2 py-3 font-semibold">
                  Student
                </th>
                <th className="whitespace-nowrap px-2 py-3 font-semibold">
                  Question
                </th>
                <th className="w-[120px] whitespace-nowrap px-2 py-3 font-semibold">
                  Submission ID
                </th>
                <th className=" w-[90px] whitespace-nowrap px-2 py-3 font-semibold">
                  Language
                </th>
                <th className="[120px] whitespace-nowrap px-2 py-3 font-semibold">
                  Verdict
                </th>
                <th className="w-[85px] whitespace-nowrap px-2 py-3 font-semibold">
                  Test Cases
                </th>
                <th className="w-[100px] whitespace-nowrap px-2 py-3 font-semibold">
                  Points
                </th>
                <th className="whitespace-nowrap px-2 py-3 font-semibold">
                  Submitted
                </th>
                <th className="whitespace-nowrap px-2 py-3 text-right font-semibold">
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
                    className={`group transition-colors hover:bg-[var(--bg-hover)] ${
                      isSelected ? "bg-[var(--bg-muted)]/60" : ""
                    }`}
                  >
                    <td className="px-2 py-3.5">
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

                    <td className="whitespace-nowrap px-2 py-3.5">
                      <div className="font-semibold text-[var(--text-primary)]">
                        {submission.user?.name || "Unknown"}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {submission.user?.email || "-"}
                      </div>
                    </td>

                    <td className="px-2 py-3.5 font-semibold text-[var(--text-primary)]">
                      {submission.question?.title || "Deleted question"}
                    </td>

                    <td className="whitespace-nowrap px-2 py-3.5">
                      <span className="inline-flex rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                        SUB-
                        {String(submission.submissionNumber ?? 0).padStart(
                          6,
                          "0",
                        )}
                      </span>
                    </td>

                    <td className=" w-[90px] whitespace-nowrap px-2 py-3.5">
                      <span className="inline-flex items-center rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-medium uppercase text-[var(--color-primary)]">
                        {submission.language}
                      </span>
                    </td>

                    <td className=" [120px] whitespace-nowrap px-2 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                          verdictStyles[submission.verdict] ||
                          "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {submission.verdict?.replaceAll("_", " ")}
                      </span>
                    </td>

                    <td className=" w-[85px] whitespace-nowrap px-2 py-3.5 font-mono text-xs font-medium text-[var(--text-secondary)]">
                      {submission.passedTestCases}/
                      {submission.totalTestCases}
                    </td>

                    <td className="whitespace-nowrap px-2 py-3.5 font-medium text-[var(--text-primary)]">
                      {submission.pointsAwarded ?? 0}
                    </td>

                    <td className="whitespace-nowrap px-2 py-3.5 text-xs text-[var(--text-secondary)]">
                      {formatDate(submission.createdAt)}
                    </td>

                    <td className="whitespace-nowrap px-2 py-3.5 text-right">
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
                  className={`flex h-8 min-w-8 items-center justify-center rounded px-2 text-sm transition ${
                    page === item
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
    </>
  );
}
