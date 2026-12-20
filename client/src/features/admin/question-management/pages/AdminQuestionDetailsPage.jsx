import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Code2,
  Database,
  Pencil,
  Trophy,
} from "lucide-react";
import { getAdminQuestionById } from "../services/questionApi";

const difficultyStyles = {
  easy: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
  medium: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  hard: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
};

const CodeBlock = ({ children, emptyText = "No content provided." }) => (
  <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[var(--border-default)] bg-[var(--bg-muted)] p-4 font-mono text-sm leading-6 text-[var(--text-primary)]">
    {children || emptyText}
  </pre>
);

const AdminQuestionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminQuestionById(id);

        if (!ignore) {
          setQuestion(response.data);
        }
      } catch (requestError) {
        if (!ignore) {
          setError(
            requestError.response?.data?.message ||
              "Failed to load question details.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchQuestion();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-[var(--text-secondary)]">
        Loading question details...
      </div>
    );
  }

  if (error || !question) {
    return (
      <main className="mx-auto max-w-3xl space-y-4 p-6">
        <div
          role="alert"
          className="rounded-xl border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-5 text-sm text-[var(--color-danger)]"
        >
          {error || "Question not found."}
        </div>
        <button
          type="button"
          onClick={() => navigate("/admin/questions")}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to questions
        </button>
      </main>
    );
  }

  const questionType = question.type === "sql" ? "PostgreSQL" : "Python";
  const difficultyStyle =
    difficultyStyles[question.difficulty] ||
    "bg-[var(--bg-muted)] text-[var(--text-secondary)]";

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 text-[var(--text-primary)] md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/questions")}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All questions
        </button>

        <button
          type="button"
          onClick={() => navigate(`/admin/questions/${id}/edit`)}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)]"
        >
          <Pencil aria-hidden="true" size={15} />
          Edit question
        </button>
      </div>

      <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[var(--bg-muted)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
            Q-{String(question.questionNumber ?? 0).padStart(4, "0")}
          </span>
          <span
            className={`rounded-md px-3 py-1 text-xs font-semibold capitalize ${difficultyStyle}`}
          >
            {question.difficulty || "Unspecified"}
          </span>
          <span
            className={`rounded-md px-3 py-1 text-xs font-semibold ${
              question.isPublished
                ? "bg-[var(--bg-success-subtle)] text-[var(--color-success)]"
                : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
            }`}
          >
            {question.isPublished ? "Published" : "Draft"}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          {question.title}
        </h1>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl bg-[var(--bg-muted)] p-4">
            {question.type === "sql" ? (
              <Database
                aria-hidden="true"
                className="h-5 w-5 text-[var(--color-primary)]"
              />
            ) : (
              <Code2
                aria-hidden="true"
                className="h-5 w-5 text-[var(--color-primary)]"
              />
            )}
            <div>
              <p className="text-xs text-[var(--text-muted)]">Language</p>
              <p className="mt-1 text-sm font-semibold">{questionType}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[var(--bg-muted)] p-4">
            <Trophy
              aria-hidden="true"
              className="h-5 w-5 text-[var(--color-primary)]"
            />
            <div>
              <p className="text-xs text-[var(--text-muted)]">Points</p>
              <p className="mt-1 text-sm font-semibold">
                {question.points ?? 0}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[var(--bg-muted)] p-4">
            <BadgeCheck
              aria-hidden="true"
              className="h-5 w-5 text-[var(--color-primary)]"
            />
            <div>
              <p className="text-xs text-[var(--text-muted)]">Test cases</p>
              <p className="mt-1 text-sm font-semibold">
                {question.type === "sql"
                  ? question.sqlTestCases?.length || 0
                  : question.testCases?.length || 0}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
        <h2 className="text-lg font-semibold">Problem description</h2>
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[var(--text-secondary)]">
          {question.description || "No description provided."}
        </p>
      </section>

      {question.examples?.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
          <div>
            <h2 className="text-lg font-semibold">Examples</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Sample input and expected output shown to students.
            </p>
          </div>

          {question.examples.map((example, index) => (
            <article
              key={`${index}-${example.input}`}
              className="space-y-4 rounded-xl border border-[var(--border-default)] p-4"
            >
              <h3 className="text-sm font-semibold">Example {index + 1}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Input
                  </p>
                  <CodeBlock>{example.input}</CodeBlock>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Output
                  </p>
                  <CodeBlock>{example.output}</CodeBlock>
                </div>
              </div>
              {example.explanation && (
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    Explanation:{" "}
                  </span>
                  {example.explanation}
                </p>
              )}
            </article>
          ))}
        </section>
      )}

      {question.constraints?.length > 0 && (
        <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
          <h2 className="text-lg font-semibold">Constraints</h2>
          <ul className="mt-4 space-y-2">
            {question.constraints.map((constraint, index) => (
              <li
                key={`${index}-${constraint}`}
                className="flex items-start gap-3 text-sm leading-6 text-[var(--text-secondary)]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                {constraint}
              </li>
            ))}
          </ul>
        </section>
      )}

      {question.type === "python" && (
        <>
          <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="mb-4 text-lg font-semibold">Starter code</h2>
            <CodeBlock>{question.starterCode}</CodeBlock>
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">Hidden test cases</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                These test cases are visible only in the admin view.
              </p>
            </div>

            {question.testCases?.length ? (
              question.testCases.map((testCase, index) => (
                <article
                  key={index}
                  className="grid gap-4 rounded-xl border border-[var(--border-default)] p-4 md:grid-cols-2"
                >
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Test {index + 1} input
                    </p>
                    <CodeBlock>{testCase.input}</CodeBlock>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Expected output
                    </p>
                    <CodeBlock>{testCase.expectedOutput}</CodeBlock>
                  </div>
                </article>
              ))
            ) : (
              <p className="text-sm text-[var(--text-muted)]">
                No Python test cases added.
              </p>
            )}
          </section>
        </>
      )}

      {question.type === "sql" && (
        <>
          <section className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen
                aria-hidden="true"
                className="h-5 w-5 text-[var(--color-primary)]"
              />
              <h2 className="text-lg font-semibold">Sample database setup</h2>
            </div>
            <CodeBlock>{question.sampleSetupSql}</CodeBlock>
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">Hidden SQL test cases</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Expected results and setup queries are visible only in the
                admin view.
              </p>
            </div>

            {question.sqlTestCases?.length ? (
              question.sqlTestCases.map((testCase, index) => (
                <article
                  key={index}
                  className="space-y-4 rounded-xl border border-[var(--border-default)] p-4"
                >
                  <h3 className="text-sm font-semibold">
                    SQL test {index + 1}
                  </h3>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Setup SQL
                    </p>
                    <CodeBlock>{testCase.setupSql}</CodeBlock>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Expected columns
                    </p>
                    <CodeBlock>
                      {testCase.expectedColumns?.join(", ")}
                    </CodeBlock>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Expected rows
                    </p>
                    <CodeBlock>
                      {JSON.stringify(testCase.expectedRows ?? [], null, 2)}
                    </CodeBlock>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Row order {testCase.orderMatters ? "matters" : "does not matter"}.
                  </p>
                </article>
              ))
            ) : (
              <p className="text-sm text-[var(--text-muted)]">
                No SQL test cases added.
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
};

export default AdminQuestionDetailsPage;
