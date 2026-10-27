import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { axiosInstance } from "../config/axiosInstance";

const QuestionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  console.log(id);

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError("");

        console.log("first ");
        const response = await axiosInstance.get(`/questions/${id}`);
        console.log(response);
        setQuestion(response.data.data);
      } catch (err) {
        console.log(err);
        setError(
          err.response?.data?.message ||
            "Unable to load question. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id]);

  const handleSolve = () => {
    if (!question) return;

    const editorPath =
      question.type === "python" ? "/python" : "/sql";

    navigate(`${editorPath}?questionId=${question._id}`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-slate-800">
            Question unavailable
          </h2>

          <p className="mt-3 text-sm text-red-600">
            {error || "Question not found."}
          </p>

          <button
            onClick={() => navigate("/questions")}
            className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            Back to Questions
          </button>
        </div>
      </div>
    );
  }

  const difficultyStyles = {
    easy: "bg-emerald-50 text-emerald-700",
    medium: "bg-amber-50 text-amber-700",
    hard: "bg-red-50 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/questions")}
            className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
          >
            ← Back to Questions
          </button>

          <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-semibold uppercase text-indigo-700">
            {question.type}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    difficultyStyles[question.difficulty] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {question.difficulty}
                </span>

                <span className="text-sm text-slate-500">
                  Coding Challenge
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {question.title}
              </h1>

              <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-slate-600 sm:text-base">
                {question.description}
              </div>
            </section>

            {question.examples?.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-bold text-slate-900">
                  Examples
                </h2>

                <div className="mt-5 space-y-5">
                  {question.examples.map((example, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <h3 className="mb-3 text-sm font-semibold text-slate-800">
                        Example {index + 1}
                      </h3>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Input
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-3 font-mono text-sm text-slate-800">
                            {example.input || "No input"}
                          </pre>
                        </div>

                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Output
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-3 font-mono text-sm text-slate-800">
                            {example.output || "No output"}
                          </pre>
                        </div>
                      </div>

                      {example.explanation && (
                        <p className="mt-4 text-sm leading-6 text-slate-600">
                          <span className="font-semibold text-slate-800">
                            Explanation:{" "}
                          </span>
                          {example.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {question.constraints?.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-lg font-bold text-slate-900">
                  Constraints
                </h2>

                <ul className="mt-4 space-y-3">
                  {question.constraints.map((constraint, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{constraint}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
            <h2 className="text-lg font-bold text-slate-900">
              Ready to solve?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Read the problem carefully, write your solution, and test it.
            </p>

            <div className="mt-5 space-y-3 border-y border-slate-100 py-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Language</span>
                <span className="font-semibold capitalize text-slate-800">
                  {question.type}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Difficulty</span>
                <span className="font-semibold capitalize text-slate-800">
                  {question.difficulty}
                </span>
              </div>
            </div>

            <button
              onClick={handleSolve}
              className="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            >
              Solve Question →
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default QuestionDetailsPage;
