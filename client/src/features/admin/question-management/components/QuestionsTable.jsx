import { Link, useNavigate } from "react-router";
import { lazy, Suspense, useState } from "react";
import {
  Code2,
  Database,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
} from "lucide-react";

const DeleteQuestionModal = lazy(() =>
  import("./DeleteQuestionModal"),
);

const QuestionsTable = ({
  questions,
  onTogglePublish,
  onDelete,
  deleteLoading,
}) => {
  const navigate = useNavigate();
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20";
      case "hard":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "bg-[var(--bg-muted)] text-[var(--text-secondary)] border-[var(--border-default)]";
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="text-sm text-[var(--text-secondary)]">
          No questions found.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)]">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[var(--border-default)] bg-[var(--bg-muted)]">
          <tr>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Question No.
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Title
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Type
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Difficulty
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Points
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Status
            </th>
            <th className="px-5 py-4 font-semibold text-[var(--text-secondary)]">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-default)]">
          {questions.map((question) => (
            <tr
              key={question._id}
              className="transition-colors hover:bg-[var(--bg-hover)]"
            >
              {/* Question Number */}
              <td className="px-5 py-4">
                <span className="inline-flex rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] px-2.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                  Q-{String(question.questionNumber ?? 0).padStart(4, "0")}
                </span>
              </td>

              {/* Title */}
              <td className="max-w-md px-5 py-4">
                <Link
                  to={`/admin/questions/${question._id}`}
                  className="font-semibold text-[var(--text-primary)] hover:text-[var(--color-primary)] hover:underline focus:outline-none focus:underline"
                >
                  {question.title}
                </Link>
              </td>

              {/* Type */}
              <td className="px-5 py-4">
                <span className="inline-flex items-center gap-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                  {question.type === "python" ? (
                    <Code2 size={15} className="text-[var(--color-primary)]" />
                  ) : (
                    <Database
                      size={15}
                      className="text-[var(--color-secondary)]"
                    />
                  )}

                  <span className="capitalize">
                    {question.type === "sql" ? "PostgreSQL" : question.type}
                  </span>
                </span>
              </td>

              {/* Difficulty */}
              <td className="px-5 py-4">
                <span
                  className={`inline-flex rounded-md border px-2.5 py-1.5 text-xs font-semibold capitalize ${getDifficultyStyle(question.difficulty)}`}
                >
                  {question.difficulty || "—"}
                </span>
              </td>

              {/* Points */}
              <td className="px-5 py-4 font-medium text-[var(--text-primary)]">
                {question.points}
              </td>

              {/* Status */}
              <td className="px-5 py-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold ${
                    question.isPublished
                      ? "bg-green-500/10 text-green-600"
                      : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      question.isPublished
                        ? "bg-green-500"
                        : "bg-[var(--text-muted)]"
                    }`}
                  />
                  {question.isPublished ? "Published" : "Draft"}
                </span>
              </td>

              {/* Actions */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/admin/questions/${question._id}/edit`)
                    }
                    title="Edit question"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-default)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onTogglePublish(question._id, question.isPublished)
                    }
                    title={question.isPublished ? "Unpublish" : "Publish"}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-default)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    {question.isPublished ? (
                      <EyeOff size={14} />
                    ) : (
                      <Eye size={14} />
                    )}
                    {question.isPublished ? "Unpublish" : "Publish"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedQuestion(question)}
                    title="Delete question"
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-500/30 px-2.5 py-2 text-xs font-medium text-red-500 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedQuestion && (
        <Suspense fallback={null}>
          <DeleteQuestionModal
            question={selectedQuestion}
            loading={deleteLoading}
            onCancel={() => setSelectedQuestion(null)}
            onConfirm={async () => {
              const success = await onDelete(selectedQuestion._id);

              if (success) {
                setSelectedQuestion(null);
              }
            }}
          />
        </Suspense>
      )}
    </div>
  );
};

export default QuestionsTable;
