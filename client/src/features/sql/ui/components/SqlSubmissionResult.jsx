/**
 * Displays the SQL submission verdict and passed test case summary.
 */
const SqlSubmissionResult = ({ submissionResult, submissionError }) => {
  if (!submissionResult && !submissionError) {
    return null;
  }

  const isAccepted = submissionResult?.verdict === "ACCEPTED";

  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
      {submissionError ? (
        <div className="rounded-lg border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-3 text-sm text-[var(--color-danger)]">
          {submissionError}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-[var(--text-primary)]">
              Submission Result
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isAccepted
                  ? "bg-[var(--bg-success-subtle)] text-[var(--color-success)]"
                  : "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]"
              }`}
            >
              {submissionResult.verdict}
            </span>
          </div>

          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Test Cases Passed:{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              {submissionResult.passedTestCases} /{" "}
              {submissionResult.totalTestCases}
            </span>
          </p>
        </>
      )}
    </div>
  );
};

export default SqlSubmissionResult;
