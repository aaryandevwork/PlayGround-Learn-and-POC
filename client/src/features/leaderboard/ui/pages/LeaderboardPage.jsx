import useLeaderboard from "../../hooks/useLeaderboard";

import LeaderboardTable from "../components/LeaderboardTable";
import LeaderboardPodium from "../components/LeaderboardPodium";
import LeaderboardLoading from "../components/LeaderboardLoading";
import LeaderboardError from "../components/LeaderboardError";
import LeaderboardStanding from "../components/LeaderboardStanding";
import { useAuth } from "../../../auth/hooks/useAuth";
import { ShieldCheck } from "lucide-react";


const LeaderboardPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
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


  const currentStudent = currentUserStats;

  const topStudents = page === 1 ? leaderboard.slice(0, 3) : [];
  const topStudent = page === 1 ? leaderboard[0] : null;

  return (
    <main className="mx-auto w-full min-w-0 max-w-[1440px] space-y-6 px-4 py-6 md:px-8">
      {/* Page Heading */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
          {isAdmin ? "Student Leaderboard" : "Leaderboard"}
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {isAdmin
            ? "Review student progress and rankings across the platform."
            : "See how you rank among fellow students."}
        </p>
      </section>

      {loading ? (
        <LeaderboardLoading />
      ) : error ? (
        <LeaderboardError message={error} />
      ) : (
        <>
          {isAdmin && (
            <section className="flex flex-col gap-4 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
                  <ShieldCheck aria-hidden="true" size={20} />
                </span>
                <div>
                  <h2 className="font-semibold text-[var(--text-primary)]">
                    Admin overview
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                    Admin accounts are not included in student scoring or
                    rankings. Use this page to review student performance.
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[var(--bg-muted)] px-4 py-3 sm:min-w-32">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Students ranked
                </p>
                <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                  {pagination?.totalStudents ?? 0}
                </p>
              </div>
            </section>
          )}

          {/* Current Student Standing */}
          {!isAdmin && currentStudent && (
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
            currentUserId={!isAdmin ? currentStudent?.userId : undefined}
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
