import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import QuestionsTable from "../components/QuestionsTable";
import { getQuestions } from "../services/questionApi";
import {
  updateQuestionPublishStatus,
  deleteQuestion,
} from "../services/questionApi";
import QuestionFilters from "../components/QuestionFilters";
import QuestionsPagination from "../components/QuestionsPagination";
import { Download, Upload, Sparkles } from "lucide-react";

const ImportQuestionsModal = lazy(() =>
  import("../components/ImportQuestionsModal"),
);
const ExportQuestionsModal = lazy(() =>
  import("../components/ExportQuestionsModal"),
);
const AIQuestionGuideModal = lazy(() =>
  import("../components/AIQuestionGuideModal"),
);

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
  const [totalQuestions, setTotalQuestions] = useState(0);

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showAIGuideModal, setShowAIGuideModal] = useState(false);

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
      setTotalQuestions(response.totalQuestions || 0);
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

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setType("");
    setDifficulty("");
    setStatus("");
    setCurrentPage(1);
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowImportModal(true)}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)]"
          >
            <Upload size={16} />
            Import
          </button>

          <button
            onClick={() => setShowAIGuideModal(true)}
            className="inline-flex items-center gap-2 rounded-md border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-600 transition-colors hover:border-purple-500/50 hover:bg-purple-500/15 dark:text-purple-400"
          >
            <Sparkles size={16} />
            AI Question Guide
          </button>

          <button
            onClick={() => setShowExportModal(true)}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)]"
          >
            <Download size={16} />
            Export
          </button>

          <button
            onClick={() => navigate("/admin/questions/new")}
            className="rounded-md bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            + Create Question
          </button>
        </div>
      </div>

      {showImportModal && (
        <Suspense fallback={null}>
          <ImportQuestionsModal
            isOpen
            onClose={() => setShowImportModal(false)}
            onImportSuccess={fetchQuestions}
          />
        </Suspense>
      )}

      {showExportModal && (
        <Suspense fallback={null}>
          <ExportQuestionsModal
            isOpen
            onClose={() => setShowExportModal(false)}
          />
        </Suspense>
      )}

      {showAIGuideModal && (
        <Suspense fallback={null}>
          <AIQuestionGuideModal
            isOpen
            onClose={() => setShowAIGuideModal(false)}
          />
        </Suspense>
      )}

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
        questionCount={totalQuestions}
        resetFilters={handleResetFilters}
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
          <QuestionsPagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        </>
      )}
    </div>
  );
};

export default AdminQuestionsPage;
