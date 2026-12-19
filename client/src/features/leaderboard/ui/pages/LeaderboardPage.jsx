import useLeaderboard from "../../hooks/useLeaderboard";

import LeaderboardTable from "../components/LeaderboardTable";
import LeaderboardPodium from "../components/LeaderboardPodium";
import LeaderboardLoading from "../components/LeaderboardLoading";
import LeaderboardError from "../components/LeaderboardError";
import LeaderboardStanding from "../components/LeaderboardStanding";


const LeaderboardPage = () => {
  const {
    leaderboard,
    currentUserStats,
    pagination,
    page,
    loading,
    error,
    nextPage,
    previousPage,
  } = useLeaderboard();


  // Find the logged-in student on the current page
  const currentStudent = currentUserStats;

  const topStudents = page === 1 ? leaderboard.slice(0, 3) : [];
  const topStudent = page === 1 ? leaderboard[0] : null;

  return (
    <main className="mx-auto w-full min-w-0 max-w-[1440px] space-y-6 px-4 py-6 md:px-8">
      {/* Page Heading */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
          Leaderboard
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          See how you rank among fellow students.
        </p>
      </section>

      {loading ? (
        <LeaderboardLoading />
      ) : error ? (
        <LeaderboardError message={error} />
      ) : (
        <>
          {/* Current Student Standing */}
          {currentStudent && (
            <LeaderboardStanding
              student={currentStudent}
              totalStudents={pagination?.totalStudents ?? 0}
            />
          )}

          {/* Top Three Students - First Page Only */}
          {page === 1 && topStudents.length > 0 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Top Performers
                </h2>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  The highest-scoring students
                </p>
              </div>

              <LeaderboardPodium students={topStudents} />
            </section>
          )}

          {/* Complete Rankings */}
          <LeaderboardTable
            leaderboard={leaderboard}
            currentUserId={currentStudent?.userId}
          />

          {/* Pagination */}
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)]">
              Page {pagination?.currentPage ?? 0} of{" "}
              {pagination?.totalPages ?? 0}
            </p>

            <div className="flex gap-2">
              <button
                onClick={previousPage}
                disabled={!pagination?.hasPrevPage || loading}
                className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={nextPage}
                disabled={!pagination?.hasNextPage || loading}
                className="rounded bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--button-primary-text)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default LeaderboardPage;
