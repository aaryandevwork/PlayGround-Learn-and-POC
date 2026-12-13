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
  questionId,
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
    <section
      className="flex min-h-0 w-full shrink-0 flex-col overflow-hidden bg-[var(--bg-surface)] lg:w-[var(--left-panel-width)] lg:min-w-[320px] lg:max-w-[65%]"
    >
      {/* Question Header */}
      <div className="flex shrink-0 flex-col gap-1.5 border-b border-[var(--border-default)] bg-[var(--bg-muted)] px-5 py-3.5">
        {questionsLoading ? (
          <>
            <p className="text-xs font-mono text-[var(--text-secondary)]">
              Loading question...
            </p>
            <div className="mt-1 h-7 w-48 animate-pulse rounded bg-[var(--bg-hover)]" />
          </>
        ) : questionsError ? (
          <div className="py-1 text-[var(--color-danger)]">
            <h2 className="text-lg font-bold">Error Loading Problem</h2>
            <p className="mt-1 text-xs">{questionsError}</p>
          </div>
        ) : question ? (
          <>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="rounded bg-[var(--bg-hover)] px-1.5 py-0.5 font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                SQL Track
              </span>
              {questionId && (
                <>
                  <span className="text-[var(--border-strong)]">•</span>
                  <span className="max-w-[140px] truncate text-[var(--text-secondary)]">
                    ID: {questionId}
                  </span>
                </>
              )}
            </div>
            <div className="mt-0.5 flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                {question.title}
              </h2>
              {question.difficulty && (
                <span
                  className={`shrink-0 rounded-full border border-[var(--border-default)] px-2.5 py-0.5 text-[11px] font-mono font-semibold uppercase ${difficultyClass}`}
                >
                  {question.difficulty}
                </span>
              )}
            </div>
          </>
        ) : null}
      </div>

      {/* Tabs */}
      <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-[var(--border-default)] bg-[var(--bg-surface)] px-4">
        {["description", "schema"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`cursor-pointer whitespace-nowrap border-b-2 px-3 py-2 text-xs font-medium capitalize transition ${
              activeTab === tab
                ? "border-[var(--color-primary)] font-semibold text-[var(--color-primary)]"
                : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab === "description" ? "Description" : "Database Schema"}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="min-h-0 flex-1 overflow-y-auto p-5 text-sm leading-relaxed">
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
