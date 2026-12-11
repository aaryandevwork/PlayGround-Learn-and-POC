
const LeaderboardStanding = ({ student, totalStudents }) => {
  if (!student) return null;

  return (
    <section className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        {/* Current Rank */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] font-mono font-semibold text-[var(--color-primary)]">
            #{student.rank}
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Your Current Standing
            </p>

            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              Rank{" "}
              <span className="text-[var(--color-primary)]">
                #{student.rank}
              </span>{" "}
              of {totalStudents} students
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-5 border-t border-[var(--border-default)] pt-3 md:border-t-0 md:pt-0">

          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Total Points
            </p>

            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {new Intl.NumberFormat("en-IN").format(student.totalPoints ?? 0)} pts
            </p>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Problems Solved
            </p>

            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {student.solvedQuestions ?? 0}/{student.totalQuestions ?? 0} solved
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LeaderboardStanding;
