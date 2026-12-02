
import { useState } from "react";
import { useNavigate } from "react-router";

import QuestionForm from "../components/QuestionForm";
import { createQuestion } from "../services/questionApi";

const CreateQuestionPage = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateQuestion = async (formData) => {
    try {
      setLoading(true);
      setError("");

      const response = await createQuestion(formData);

      console.log("Question created:", response);

      navigate("/admin/questions");
    } catch (err) {
      console.error("Create question error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to create question. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Create Question
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Add a new Python or SQL coding question.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/questions")}
          className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm"
        >
          Cancel
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-[var(--bg-surface)] p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      <div className="max-w-7xl rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
        <QuestionForm
          onSubmit={handleCreateQuestion}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default CreateQuestionPage;
