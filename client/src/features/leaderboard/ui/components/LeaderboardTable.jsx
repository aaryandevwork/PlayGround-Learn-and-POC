const formatPoints = (points) =>
  new Intl.NumberFormat("en-IN").format(points ?? 0);

const LeaderboardTable = ({ leaderboard, currentUserId }) => {
  return (
    <section className="overflow-hidden rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between border-b border-[var(--border-default)] px-5 py-4">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)]">
            Student Rankings
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            All students ranked by total points
          </p>
        </div>

        <span className="rounded-lg bg-[var(--bg-muted)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
          ALL TIME
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="bg-[var(--bg-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
              <th className="px-5 py-3 font-medium">Rank</th>
              <th className="px-5 py-3 font-medium">Student</th>
              <th className="px-5 py-3 text-right font-medium">Solved</th>
              <th className="px-5 py-3 text-right font-medium">Completion</th>
              <th className="px-5 py-3 text-right font-medium">Total Points</th>
            </tr>
          </thead>

          <tbody>
            <tr aria-hidden="true">
              <td colSpan="5" className="h-2 border-0 p-0"></td>
            </tr>
            {leaderboard.map((student) => {
              const isCurrentUser = student.userId === currentUserId;

              return (
                <tr
                  key={student.userId}
                  className={`border-t border-[var(--border-default)] transition-colors ${
                    isCurrentUser
                      ? "border-l-3 border-l-[var(--color-primary)] bg-[var(--bg-muted)]"
                      : "border-l-4 border-l-transparent hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  <td className="px-5 py-4">
                    <span
                      className={`font-mono text-sm font-semibold ${
                        student.rank <= 3
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      #{student.rank}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg-muted)] text-sm font-semibold text-[var(--color-primary)]">
                        {student.name
                          ?.split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[var(--text-primary)]">
                          {student.name}
                        </span>

                        {isCurrentUser && (
                          <span className="rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[10px] font-semibold text-white">
                            You
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-right text-sm text-[var(--text-secondary)]">
                    {student.solvedQuestions}/{student.totalQuestions}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {student.completionPercentage ?? 0}%
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {formatPoints(student.totalPoints)}
                  </td>
                </tr>
              );
            })}

            {leaderboard.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-5 py-10 text-center text-[var(--text-muted)]"
                >
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default LeaderboardTable;
