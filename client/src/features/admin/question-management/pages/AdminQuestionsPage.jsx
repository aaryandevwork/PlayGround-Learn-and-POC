import { useEffect, useState } from "react";

import QuestionsTable from "../components/QuestionsTable";
import { getQuestions } from "../services/questionApi";

const AdminQuestionsPage = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getQuestions({
        page: currentPage,
        limit: 10,
      });

      setQuestions(response.data || []);
      setTotalPages(response.totalPages || 1);
    } catch (error) {
      console.error("Fetch questions error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to fetch questions. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [currentPage]);

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Question Management
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Manage Python and SQL coding questions.
        </p>
      </div>

      {/* Questions Table */}
      {loading ? (
        <div className="py-10 text-center text-[var(--text-secondary)]">
          Loading questions...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-500/30 bg-[var(--bg-surface)] p-6 text-center">
          <p className="text-red-500">{error}</p>

          <button
            onClick={fetchQuestions}
            className="mt-3 text-sm font-medium text-[var(--color-primary)]"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <QuestionsTable questions={questions} />

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm text-[var(--text-secondary)]">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminQuestionsPage;