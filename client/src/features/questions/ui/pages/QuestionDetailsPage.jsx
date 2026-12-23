import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { axiosInstance } from "../../../../config/axiosInstance";

const QuestionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get(`/questions/${id}`);

        setQuestion(response.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load question. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [id]);

  const handleSolve = () => {
    if (!question) return;

    const editorPath = question.type === "python" ? "codeEditor/python" : "codeEditor/sql/question";

    navigate(`/student/${editorPath}?questionId=${question._id}`);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-app)]">
        <div className="h-10 w-10 animate-spin rounded-md border-4 border-[var(--color-primary)] border-t-transparent" />
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-app)] px-4">
        <div className="w-full max-w-md rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-8 text-center shadow-[var(--shadow-card)]">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Question unavailable
          </h2>

          <p className="mt-3 text-sm text-[var(--color-danger)]">
            {error || "Question not found."}
          </p>

          <button
            onClick={() => navigate("/questions")}
            className="mt-6 rounded-md bg-[var(--color-primary)] px-5 py-3 font-medium text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)]"
          >
            Back to Questions
          </button>
        </div>
      </div>
    );
  }

  const difficultyStyles = {
    easy: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
    medium: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
    hard: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
  };

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">

      <main className="mx-auto w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-6">
            <section className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-md px-3 py-1 text-xs font-semibold capitalize ${difficultyStyles[question.difficulty] ||
                    "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
                    }`}
                >
                  {question.difficulty}
                </span>

                <span className="text-sm text-[var(--text-secondary)]">Coding Challenge</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {question.title}
              </h1>

              <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                {question.description}
              </div>
            </section>

            {question.examples?.length > 0 && (
              <section className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">Examples</h2>

                <div className="mt-5 space-y-5">
                  {question.examples.map((example, index) => (
                    <div
                      key={index}
                      className="rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)] p-4"
                    >
                      <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
                        Example {index + 1}
                      </h3>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                            Input
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded-md bg-[var(--bg-code-editor)] p-3 font-mono text-sm text-[var(--text-code-editor)]">
                            {example.input || "No input"}
                          </pre>
                        </div>

                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                            Output
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded-md bg-[var(--bg-code-editor)] p-3 font-mono text-sm text-[var(--text-code-editor)]">
                            {example.output || "No output"}
                          </pre>
                        </div>
                      </div>

                      {example.explanation && (
                        <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-primary)]">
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
              <section className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Constraints
                </h2>

                <ul className="mt-4 space-y-3">
                  {question.constraints.map((constraint, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-md bg-[var(--color-primary)]" />
                      <span>{constraint}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-6">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Ready to solve?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              Read the problem carefully, write your solution, and test it.
            </p>

            <div className="mt-5 space-y-3 border-y border-[var(--border-default)] py-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[var(--text-secondary)]">Language</span>
                <span className="font-semibold capitalize text-[var(--text-primary)]">
                  {question.type}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[var(--text-secondary)]">Difficulty</span>
                <span className="font-semibold capitalize text-[var(--text-primary)]">
                  {question.difficulty}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[var(--text-secondary)]">Points</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {question.points ?? 0}
                </span>
              </div>
            </div>

            <button
              onClick={handleSolve}
              className="mt-5 w-full rounded-md bg-[var(--color-primary)] px-5 py-3 font-semibold text-[var(--button-primary-text)] shadow-sm transition hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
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
