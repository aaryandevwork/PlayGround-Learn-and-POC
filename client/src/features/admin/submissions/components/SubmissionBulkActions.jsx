
import { Trash2 } from "lucide-react";

const SubmissionBulkActions = ({
  loading,
  error,
  submissions,
  selectedIds,
  deleting,
  deleteSelected,
  deleteError,
}) => {
  return (
    <>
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
    </>
  );
};

export default SubmissionBulkActions;
