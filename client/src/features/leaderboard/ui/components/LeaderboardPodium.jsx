
const formatPoints = (points) =>
  new Intl.NumberFormat("en-IN").format(points ?? 0);

const LeaderboardPodium = ({ students }) => {
  if (!students.length) return null;

  // Second position on left, first in center, third on right.
  const podiumStudents = [
    students[1],
    students[0],
    students[2],
  ].filter(Boolean);

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end">
      {podiumStudents.map((student) => {
        const isFirst = student.userId === students[0].userId;

        return (
          <div
            key={student.userId}
            className={`flex flex-col items-center rounded-md border bg-[var(--bg-surface)] p-5 text-center shadow-[var(--shadow-card)] ${
              isFirst
                ? "order-1 border-2 border-[var(--color-primary)] md:order-2 md:py-7"
                : student === students[1]
                  ? "order-2 border-[var(--border-default)] md:order-1"
                  : "order-3 border-[var(--border-default)] md:order-3"
            }`}
          >
            <span
              className={`mb-3 rounded-full px-3 py-1 text-xs font-semibold ${
                isFirst
                  ? "bg-[var(--color-primary)] text-[var(--text-inverted)]"
                  : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
              }`}
            >
              #{student.rank}
            </span>

            <div
              className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ${
                isFirst
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--bg-muted)] text-[var(--color-primary)]"
              }`}
            >
              {student.name
                ?.split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>

            <h3 className="font-semibold text-[var(--text-primary)]">
              {student.name}
            </h3>

            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {isFirst ? "Top Performer" : "Student"}
            </p>

            <div className="mt-4 flex w-full items-center justify-center border-t border-[var(--border-default)] pt-3">
              <span
                className={`font-semibold ${
                  isFirst
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                {formatPoints(student.totalPoints)} pts
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default LeaderboardPodium;
