import SqlQuestionDescription from "./SqlQuestionDescription";
import SqlDatabaseSchema from "./SqlDatabaseSchema";

const DIFFICULTY_STYLES = {
  easy: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
  medium: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  hard: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
};

/**
 * Left panel displaying SQL question metadata, tabs, description, and schema.
 */
const SqlQuestionPanel = ({
  question,
  questionsLoading,
  questionsError,
  activeTab,
  onTabChange,
  schema,
  schemaLoading,
  schemaError,
}) => {
  const difficultyClass =
    DIFFICULTY_STYLES[question?.difficulty?.toLowerCase()] ??
    "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]";

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      {/* Question Header */}
      <div className="border-b border-[var(--border-default)] p-5">
        {questionsLoading ? (
          <p className="text-sm text-[var(--text-muted)]">
            Loading question...
          </p>
        ) : questionsError ? (
          <div className="text-[var(--color-danger)]">
            <h2 className="font-semibold">Could not load question</h2>
            <p className="mt-2 text-sm">{questionsError}</p>
          </div>
        ) : question ? (
          <>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded bg-[var(--bg-muted)] px-2 py-1 text-xs font-semibold text-[var(--color-primary)]">
                SQL TRACK
              </span>
              <span
                className={`rounded px-2 py-1 text-xs font-semibold uppercase ${difficultyClass}`}
              >
                {question.difficulty}
              </span>
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {question.title}
            </h2>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Solve this SQL problem using PostgreSQL.
            </p>
          </>
        ) : null}
      </div>

      {/* Tabs */}
      <div className="flex gap-6 overflow-x-auto border-b border-[var(--border-default)] px-5">
        {["description", "schema"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`cursor-pointer whitespace-nowrap border-b-2 py-3 text-sm font-semibold capitalize transition ${
              activeTab === tab
                ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab === "description" ? "Description" : "Database Schema"}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="max-h-[calc(100vh-220px)] min-h-[450px] overflow-y-auto p-5">
        {activeTab === "description" ? (
          <SqlQuestionDescription question={question} />
        ) : (
          <SqlDatabaseSchema
            schema={schema}
            schemaLoading={schemaLoading}
            schemaError={schemaError}
          />
        )}
      </div>
    </section>
  );
};

export default SqlQuestionPanel;
