import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import QuestionsTable from "../components/QuestionsTable";
import { getQuestions } from "../services/questionApi";
import {
  updateQuestionPublishStatus,
  deleteQuestion,
} from "../services/questionApi";
import QuestionFilters from "../components/QuestionFilters";

const AdminQuestionsPage = () => {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [status, setStatus] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getQuestions({
        page: currentPage,
        limit: 10,
        search: debouncedSearch,
        type,
        difficulty,
        status,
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

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      await updateQuestionPublishStatus(id, !currentStatus);
      await fetchQuestions();
    } catch (error) {
      console.error("Failed to update publish status:", error);
    }
  };

  const handleDeleteQuestion = async (id) => {
    setDeleteLoading(true);

    try {
      await deleteQuestion(id);
      await fetchQuestions();
      return true;
    } catch (error) {
      console.error("Failed to delete question:", error);
      return false;
    } finally {
      setDeleteLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [currentPage, debouncedSearch, type, difficulty, status]);

  //Debounce Concept
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 400);

  return () => clearTimeout(timer);
}, [search]);

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Question Management
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage Python and SQL coding questions.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/questions/new")}
          className="rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          + Create Question
        </button>
      </div>

      <QuestionFilters
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
        type={type}
        onTypeChange={(value) => {
          setType(value);
          setCurrentPage(1);
        }}
        difficulty={difficulty}
        onDifficultyChange={(value) => {
          setDifficulty(value);
          setCurrentPage(1);
        }}
        status={status}
        onStatusChange={(value) => {
          setStatus(value);
          setCurrentPage(1);
        }}
      />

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
          <QuestionsTable
            questions={questions}
            onTogglePublish={handleTogglePublish}
            onDelete={handleDeleteQuestion}
            deleteLoading={deleteLoading}
          />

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
