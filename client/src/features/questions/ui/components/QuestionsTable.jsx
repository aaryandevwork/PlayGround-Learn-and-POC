
import QuestionRow from "./QuestionRow";

const QuestionsTable = ({
  questions,
  openQuestion,
  getStatus,
  getDifficultyStyle,
}) => {
  console.log(questions);
  return (
    <section className="overflow-hidden rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      {/* Table Header */}
      <div className="flex flex-col gap-1 border-b border-[var(--border-default)] px-4 py-4 sm:px-5">
        <h2 className="text-base font-semibold">
          Problems Catalog
        </h2>

        <p className="text-xs text-[var(--text-muted)]">
          Browse and practice available coding challenges.
        </p>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-[var(--bg-muted)] text-[var(--text-secondary)]">
              <th className="w-20 px-4 py-4 text-center text-xs font-semibold uppercase tracking-wide">
                Status
              </th>

              <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wide">
                Problem
              </th>

              <th className="w-40 px-4 py-4 text-xs font-semibold uppercase tracking-wide">
                Environment
              </th>

              <th className="w-32 px-4 py-4 text-xs font-semibold uppercase tracking-wide">
                Difficulty
              </th>

              <th className="w-40 px-4 py-4 text-right text-xs font-semibold uppercase tracking-wide">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-default)]">
            {questions.map((question) => (
              <QuestionRow
                key={question._id}
                question={question}
                openQuestion={openQuestion}
                getStatus={getStatus}
                getDifficultyStyle={getDifficultyStyle}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default QuestionsTable;
