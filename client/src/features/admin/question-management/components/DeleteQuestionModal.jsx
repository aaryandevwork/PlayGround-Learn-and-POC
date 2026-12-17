
const DeleteQuestionModal = ({
  question,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!question) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-xl">

        {/* Header */}
        <div className="border-b border-[var(--border-default)] px-5 py-4">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Delete Question
          </h2>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Are you sure you want to delete this question?
            This action cannot be undone.
          </p>
        </div>

        {/* Question Details */}
        <div className="p-5">
          <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] p-3">
            <p className="font-medium text-[var(--text-primary)]">
              {question.title}
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              <span className="rounded-md border border-[var(--border-default)] px-2 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {question.type?.toUpperCase()}
              </span>

              <span className="rounded-md border border-[var(--border-default)] px-2 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {question.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-2 border-t border-[var(--border-default)] px-5 py-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-md border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeleteQuestionModal;
