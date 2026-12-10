import { useNavigate } from "react-router";
import {
  Search,
  Shuffle,
  Code2,
  Database,
  CheckCircle2,
  Circle,
  Clock3,
  ChevronLeft,
  ChevronRight,
  FilterX,
  ArrowUpRight,
} from "lucide-react";

import useQuestions from "../../hooks/useQuestions";
import QuestionsHeader from "../components/QuestionsHeader";
import QuestionsStats from "../components/QuestionsStats";
import QuestionsFilters from "../components/QuestionsFilters";
import QuestionsLoading from "../components/QuestionsLoading";
import QuestionsError from "../components/QuestionsError";
import QuestionsEmpty from "../components/QuestionsEmpty";
import QuestionRow from "../components/QuestionRow";
import QuestionsTable from "../components/QuestionsTable";
import QuestionsPagination from "../components/QuestionsPagination";

const QuestionsPage = () => {
  const navigate = useNavigate();

  const {
    questions,
    loading,
    error,

    search,
    setSearch,

    type,
    setType,

    difficulty,
    setDifficulty,

    userStatus,
    setUserStatus,

    currentPage,
    setCurrentPage,

    totalPages,
    totalQuestions,

    resetFilters,

    stats,
    statsLoading,
  } = useQuestions();

  const openQuestion = (id) => {
    navigate(`/student/question/${id}`);
  };

  const pickRandomQuestion = () => {
    if (!questions.length) return;

    const randomIndex = Math.floor(Math.random() * questions.length);

    openQuestion(questions[randomIndex]._id);
  };

  const getStatus = (question) => {
    const value = question.userStatus || question.status;

    if (value === "solved" || value === "accepted") {
      return {
        label: "Solved",
        icon: CheckCircle2,
        className: "text-[var(--color-success)]",
      };
    }

    if (value === "attempted" || value === "in-progress") {
      return {
        label: "Attempted",
        icon: Clock3,
        className: "text-[var(--color-secondary)]",
      };
    }

    return {
      label: "Not started",
      icon: Circle,
      className: "text-[var(--text-muted)]",
    };
  };

  const getDifficultyStyle = (value) => {
    switch (value?.toLowerCase()) {
      case "easy":
        return "bg-[var(--bg-muted)] text-[var(--color-success)]";

      case "medium":
        return "bg-[var(--bg-muted)] text-[var(--color-warning)]";

      case "hard":
        return "bg-[var(--bg-muted)] text-[var(--color-danger)]";

      default:
        return "bg-[var(--bg-muted)] text-[var(--text-secondary)]";
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg-app)] px-3 py-5 text-[var(--text-primary)] sm:px-5 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        {/* Page Header */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <QuestionsHeader />
            </div>

            <button
              type="button"
              onClick={pickRandomQuestion}
              disabled={questions.length === 0}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--button-primary-text)] shadow-sm transition hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Shuffle size={17} />
              Pick One
            </button>
          </div>

          {/* Statistics */}
          <QuestionsStats
            totalQuestions={stats.totalQuestions}
            completed={stats.completed}
            attempted={stats.attempted}
            loading={statsLoading}
          />
        </section>

        {/* Search and Filters */}
        <QuestionsFilters
          search={search}
          setSearch={setSearch}
          type={type}
          setType={setType}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          status={userStatus}
          setStatus={setUserStatus}
          resetFilters={resetFilters}
          questionCount={totalQuestions}
        />

        {/* Loading */}
        {loading && <QuestionsLoading />}

        {/* Error */}
        {!loading && error && <QuestionsError error={error} />}

        {/* Empty State */}
        {!loading && !error && questions.length === 0 && (
          <QuestionsEmpty resetFilters={resetFilters} />
        )}

        {/* Questions Table */}
        {!loading && !error && questions.length > 0 && (
          <section>
            <QuestionsTable
              questions={questions}
              openQuestion={openQuestion}
              getStatus={getStatus}
              getDifficultyStyle={getDifficultyStyle}
            />

            {totalPages > 1 && (
              <QuestionsPagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
              />
            )}
          </section>
        )}
      </div>
    </main>
  );
};

export default QuestionsPage;
