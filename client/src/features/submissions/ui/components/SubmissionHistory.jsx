import useSubmissionHistory from "../../hooks/useSubmissionHistory";
import SubmissionCodeModal from "./SubmissionCodeModal";
import SubmissionHistoryFilters from "./SubmissionHistoryFilters";
import SubmissionHistoryHeader from "./SubmissionHistoryHeader";
import SubmissionHistoryTable from "./SubmissionHistoryTable";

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

  return (
    <section className="space-y-5">
      <SubmissionHistoryHeader questionId={questionId} stats={stats} />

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

      {!error && stats.total > 0 && (
        <SubmissionHistoryFilters
          submissions={submissions}
          pagination={pagination}
          searchTerm={searchTerm}
          languageFilter={languageFilter}
          verdictFilter={verdictFilter}
          dateFilter={dateFilter}
          newestFirst={newestFirst}
          clearFilters={clearFilters}
          changeSearchTerm={changeSearchTerm}
          changeLanguageFilter={changeLanguageFilter}
          changeVerdictFilter={changeVerdictFilter}
          changeDateFilter={changeDateFilter}
          toggleSortOrder={toggleSortOrder}
        />
      )}

      {!loading && !error && stats.total === 0 && (
        <div className="rounded border border-[var(--border-default)] p-8 text-center">
          <p className="font-medium text-[var(--text-primary)]">
            No submissions yet
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Your submitted solutions will appear here.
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
        <SubmissionHistoryTable
          questionId={questionId}
          submissions={submissions}
          pagination={pagination}
          page={page}
          paginationItems={paginationItems}
          previousPage={previousPage}
          goToPage={goToPage}
          nextPage={nextPage}
          openCode={openCode}
        />
      )}

      <SubmissionCodeModal
        selectedCode={selectedCode}
        codeCopied={codeCopied}
        clipboardError={clipboardError}
        closeCode={closeCode}
        copySelectedCode={copySelectedCode}
      />
    </section>
  );
}
