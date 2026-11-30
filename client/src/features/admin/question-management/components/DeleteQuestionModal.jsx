const DeleteQuestionModal = ({
  question,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  if (!question) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">

        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white">
            Delete Question
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Are you sure you want to delete this question?
            This action cannot be undone.
          </p>
        </div>

        {/* Question Details */}
        <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800 p-3">
          <p className="font-medium text-white">
            {question.title}
          </p>

          <div className="mt-2 flex gap-2">
            <span className="rounded-md bg-slate-700 px-2 py-1 text-xs text-slate-300">
              {question.type?.toUpperCase()}
            </span>

            <span className="rounded-md bg-slate-700 px-2 py-1 text-xs text-slate-300">
              {question.difficulty}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeleteQuestionModal;