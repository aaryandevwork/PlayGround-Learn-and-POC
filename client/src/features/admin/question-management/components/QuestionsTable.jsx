import { useNavigate } from "react-router";
import DeleteQuestionModal from "./DeleteQuestionModal";
import { useState } from "react";

const QuestionsTable = ({
  questions,
  onTogglePublish,
  onDelete,
  deleteLoading,
}) => {
  const navigate = useNavigate();
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center">
        <p className="text-[var(--text-secondary)]">No questions found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[var(--border-default)] bg-[var(--bg-muted)]">
          <tr>
            <th className="px-5 py-4 font-semibold">Title</th>
            <th className="px-5 py-4 font-semibold">Type</th>
            <th className="px-5 py-4 font-semibold">Difficulty</th>
            <th className="px-5 py-4 font-semibold">Points</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-default)]">
          {questions.map((question) => (
            <tr key={question._id} className="hover:bg-[var(--bg-hover)]">
              <td className="px-5 py-4 font-medium">{question.title}</td>

              <td className="px-5 py-4">
                <span className="capitalize">{question.type}</span>
              </td>

              <td className="px-5 py-4">
                <span className="capitalize">{question.difficulty}</span>
              </td>

              <td className="px-5 py-4">{question.points}</td>

              <td className="px-5 py-4">
                <span
                  className={
                    question.isPublished
                      ? "text-green-600"
                      : "text-[var(--text-secondary)]"
                  }
                >
                  {question.isPublished ? "Published" : "Draft"}
                </span>
              </td>
              <td className="px-5 py-4 flex gap-3">
                <button
                  onClick={() =>
                    navigate(`/admin/questions/${question._id}/edit`)
                  }
                  className="rounded-lg border border-[var(--border-default)] px-3 py-1.5 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
                >
                  Edit
                </button>
                <button
                  onClick={() =>
                    onTogglePublish(question._id, question.isPublished)
                  }
                  className="rounded-lg border border-[var(--border-default)] px-3 py-1.5 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
                >
                  {question.isPublished ? "Unpublish" : "Publish"}
                </button>
                <button
                  onClick={() => setSelectedQuestion(question)}
                  className="rounded-lg border border-red-500/30 px-3 py-1.5 text-sm font-medium text-red-500 transition hover:bg-red-500/10"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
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
    </div>
  );
};

export default QuestionsTable;
