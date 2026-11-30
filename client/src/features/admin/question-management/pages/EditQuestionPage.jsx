import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import QuestionForm from "../components/QuestionForm";
import {
  getAdminQuestionById,
  updateQuestion,
} from "../services/questionApi";

const EditQuestionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminQuestionById(id);

        setQuestion(response.data);
      } catch (err) {
        console.error("Fetch question error:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load question.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id]);

  const handleUpdateQuestion = async (formData) => {
    try {
      setSaving(true);
      setError("");

      await updateQuestion(id, formData);

      navigate("/admin/questions");
    } catch (err) {
      console.error("Update question error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update question.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-[var(--text-secondary)]">
        Loading question...
      </div>
    );
  }

  if (error && !question) {
    return (
      <div className="space-y-4 p-6">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => navigate("/admin/questions")}
          className="rounded-lg border border-[var(--border-default)] px-4 py-2"
        >
          Back to Questions
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Edit Question
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Update the existing coding question.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      <div className="max-w-3xl rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
        <QuestionForm
          initialData={question}
          onSubmit={handleUpdateQuestion}
          loading={saving}
        />
      </div>
    </div>
  );
};

export default EditQuestionPage;