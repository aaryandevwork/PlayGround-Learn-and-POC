import { useEffect, useState } from "react";
import { axiosInstance } from "../../../../config/axiosInstance";
import { useNavigate } from "react-router";
import NavBar from "../../../../shared/ui/components/NavBar";

const filters = [
  { label: "All Questions", value: "" },
  { label: "Python", value: "python" },
  { label: "SQL", value: "sql" },
];

const QuestionsPage = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [type, setType] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("accessToken");

        const response = await axiosInstance.get("/questions", {
          params: {
            ...(type ? { type } : {}),
            page: currentPage,
            limit: 10,
          },
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        setQuestions(response.data.data);
        setTotalPages(response.data.totalPages);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load questions. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [type, currentPage]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-4 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}

        <NavBar />
        <header className="flex items-center justify-between gap-4 mt-3 rounded-3xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50 p-6 shadow-sm sm:p-9">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] text-indigo-600">
              LEARN BY DOING
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Practice Questions
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Sharpen your coding skills, one problem at a time.
            </p>
          </div>

          <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-extrabold text-indigo-600 sm:flex">
            {"</>"}
          </div>
        </header>

        {/* Filters */}
        <section className="my-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Filter questions">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => {
                  setType(filter.value);
                  setCurrentPage(1);
                }}
                aria-pressed={type === filter.value}
                className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  type === filter.value
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {!loading && !error && (
            <p className="text-sm text-slate-500">
              {questions.length}{" "}
              {questions.length === 1 ? "question" : "questions"}
            </p>
          )}
        </section>

        {/* Loading */}
        {loading && (
          <div
            className="flex min-h-56 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white"
            role="status"
          >
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="text-sm text-slate-500">Loading questions...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center"
            role="alert"
          >
            <h2 className="text-lg font-bold text-red-700">
              Couldn't load questions
            </h2>
            <p className="mt-2 text-sm text-slate-500">{error}</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && questions.length === 0 && (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-xl font-bold text-indigo-600">
              {"{ }"}
            </div>

            <h2 className="mt-4 text-lg font-bold">No questions found</h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              There are no published questions in this category yet.
            </p>

            {type && (
              <button
                type="button"
                onClick={() => setType("")}
                className="mt-5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                View all questions
              </button>
            )}
          </div>
        )}

        {/* Question cards */}
        {!loading && !error && questions.length > 0 && (
          <section
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            aria-label="Available questions"
          >
            {questions.map((question, index) => (
              <article
                onClick={() => navigate(`/student/codeEditor/question/${question._id}`)}
                key={question._id}
                className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-400">
                    #{String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                      question.difficulty === "easy"
                        ? "bg-emerald-50 text-emerald-700"
                        : question.difficulty === "medium"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {question.difficulty}
                  </span>
                </div>

                <h2 className="mt-5 break-words text-lg font-bold leading-7 text-slate-800 transition-colors group-hover:text-indigo-700">
                  {question.title}
                </h2>

                <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-500">
                  {question.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-slate-600">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        question.type === "python"
                          ? "bg-indigo-500"
                          : "bg-amber-500"
                      }`}
                    />
                    {question.type.toUpperCase()}
                  </span>

                  <span className="text-xs text-slate-400">
                    Practice problem
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {/* Previous */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-10 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    currentPage === page
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {page}
                </button>
              ),
            )}

            {/* Next */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default QuestionsPage;
