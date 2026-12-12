/**
 * Renders the SQL problem description, constraints, and examples.
 */
const SqlQuestionDescription = ({ question }) => {
  if (!question) {
    return (
      <p className="text-sm text-[var(--text-muted)]">
        Question details are not available.
      </p>
    );
  }

  return (
    <>
      {/* Problem Description */}
      <div className="mb-6 rounded-lg border border-[var(--border-default)] bg-[var(--bg-muted)] p-4">
        <h3 className="mb-3 flex items-center gap-2 font-semibold text-[var(--color-primary)]">
          <span>▣</span> Problem Description
        </h3>
        <p className="whitespace-pre-wrap text-sm leading-7 text-[var(--text-secondary)]">
          {question.description}
        </p>
      </div>

      {/* Constraints */}
      {question.constraints?.length > 0 && (
        <div className="mb-6">
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <span className="text-[var(--color-primary)]">☷</span>
            Constraints
          </h3>
          <ul className="space-y-2">
            {question.constraints.map((constraint, index) => (
              <li
                key={index}
                className="flex gap-2 text-sm text-[var(--text-secondary)]"
              >
                <span className="text-[var(--color-primary)]">•</span>
                {constraint}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Examples */}
      {question.examples?.length > 0 && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <span className="text-[var(--color-primary)]">▤</span>
            Examples
          </h3>
          {question.examples.map((example, index) => (
            <div
              key={index}
              className="mb-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-muted)] p-4"
            >
              <h4 className="mb-3 text-sm font-semibold text-[var(--color-primary)]">
                Example {index + 1}
              </h4>

              <div className="mb-3">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Input:
                </span>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-secondary)]">
                  {example.input}
                </pre>
              </div>

              <div>
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Output:
                </span>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 text-sm text-[var(--text-secondary)]">
                  {example.output}
                </pre>
              </div>

              {example.explanation && (
                <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
                  {example.explanation}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SqlQuestionDescription;
