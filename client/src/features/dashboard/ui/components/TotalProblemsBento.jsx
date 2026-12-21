import { useNavigate } from "react-router";
import { BookOpen, Check, CheckCircle2, Gauge } from "lucide-react";

import useStudentDashboard from "../../hooks/useStudentDashboard";
import Skeleton from "../../../../shared/ui/components/Skeleton";

function TotalProblemsBentoSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      aria-busy="true"
      aria-label="Loading dashboard statistics"
    >
      {/* Card 1 */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="w-8 h-8 rounded-lg" />
        </div>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <Skeleton className="h-9 w-16" />
            <Skeleton className="h-3 w-14" />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-16" />
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-14" />
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-5 w-16" />
        </div>
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <Skeleton className="h-9 w-12" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-4 w-10" />
          </div>
          <Skeleton className="w-full h-2 rounded-full mt-2" />
        </div>
        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3.5 w-36" />
          <Skeleton className="w-8 h-8 rounded-lg" />
        </div>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <Skeleton className="h-9 w-14" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="mt-2 h-4 w-36" />
        </div>
        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>

      {/* Card 4 */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="mt-4 space-y-3">
          <div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-7 w-10" />
            </div>
            <Skeleton className="mt-2 h-2 w-full rounded-full" />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-7 w-10" />
            </div>
            <Skeleton className="mt-2 h-2 w-full rounded-full" />
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

export default function TotalProblemsBento() {
  const navigate = useNavigate();

  const { stats, loading, error } = useStudentDashboard();

  const remainingQuestions = Math.max(
    stats.totalQuestions - stats.totalSolved,
    0,
  );

  const otherSubmissions = Math.max(
    stats.totalSubmissions - stats.acceptedSubmissions,
    0,
  );

  if (loading) {
    return <TotalProblemsBentoSkeleton />;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-[var(--color-danger)] bg-[var(--bg-danger-subtle)] p-4 text-sm text-[var(--color-danger)]">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Problem Inventory */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Curriculum Catalog
          </span>
          <div className="w-8 h-8 rounded-lg bg-[var(--bg-muted)] flex items-center justify-center text-[var(--color-primary)]">
            <BookOpen size={18} />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {loading ? "..." : stats.totalQuestions}
            </span>
            <span className="text-xs text-[var(--text-muted)]">problems</span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => navigate("/student/questions?type=python")}
              className="px-2 py-0.5 rounded bg-[var(--bg-muted)] hover:bg-[var(--bg-hover)] text-xs font-mono font-medium text-[var(--text-primary)] transition-colors"
              title="View Python Questions"
            >
              {loading ? "..." : stats.pythonQuestions} Python
            </button>

            <span className="text-[var(--border-strong)] text-xs">•</span>

            <button
              type="button"
              onClick={() => navigate("/student/questions?type=sql")}
              className="px-2 py-0.5 rounded bg-[var(--bg-muted)] hover:bg-[var(--bg-hover)] text-xs font-mono font-medium text-[var(--text-primary)] transition-colors"
              title="View SQL Questions"
            >
              {loading ? "..." : stats.sqlQuestions} SQL
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
          <span>Active track: CS-301</span>
          <span className="text-[var(--color-success)] flex items-center gap-0.5 font-semibold">
            Synced <Check size={13} strokeWidth={2.5} />
          </span>
        </div>
      </div>

      {/* Card 2: Completion Pace */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Completion Pace
          </span>

          <span className="px-2 py-0.5 rounded bg-[var(--bg-success-subtle)] text-[var(--color-success)] font-mono text-[11px] font-semibold">
            All-time
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {loading ? "..." : stats.totalSolved}
              </span>

              <span className="text-xs text-[var(--text-muted)]">
                / {stats.totalQuestions} solved
              </span>
            </div>

            <span className="font-mono text-xs font-bold text-[var(--color-primary)]">
              {loading ? "..." : stats.completionPercentage}%
            </span>
          </div>

          <div className="w-full h-2 bg-[var(--bg-muted)] rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(stats.completionPercentage, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
          <span>Published questions</span>
          <span className="text-[var(--color-primary)] font-semibold">
            {loading ? "..." : remainingQuestions} remaining
          </span>
        </div>
      </div>

      {/* Card 3: Execution Reliability */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Execution Reliability
          </span>

          <div className="w-8 h-8 rounded-lg bg-[var(--bg-muted)] flex items-center justify-center text-[var(--color-secondary)]">
            <Gauge size={18} />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {loading ? "..." : stats.totalSubmissions}
            </span>

            <span className="text-xs text-[var(--text-muted)]">submissions</span>
          </div>

          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 font-mono text-xs text-[var(--color-success)]">
              <CheckCircle2 size={13} />
              <span className="font-bold">
                {loading ? "..." : stats.acceptanceRate}%
              </span>
              acceptance rate
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
          <span>{loading ? "..." : stats.acceptedSubmissions} Accepted</span>
          <span className="font-medium text-[var(--text-primary)]">
            {loading ? "..." : otherSubmissions} Other verdicts
          </span>
        </div>
      </div>

      {/* Card 4: Python & SQL Solved */}
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Solved by Language
          </span>

          <span className="flex items-center gap-1 text-[var(--color-warning)] font-mono text-[11px] font-semibold">
            <span>🔥</span> Progress
          </span>
        </div>

        <div className="mt-4">
          {/* Python Solved */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--text-muted)] font-mono">
              Python Solved
            </span>

            <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {loading ? "..." : stats.pythonSolved}
            </span>
          </div>

          <div className="mt-2 h-2 w-full bg-[var(--bg-muted)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-secondary)] rounded-full transition-all duration-500"
              style={{
                width: `${
                  stats.pythonQuestions > 0
                    ? Math.min(
                        (stats.pythonSolved / stats.pythonQuestions) * 100,
                        100,
                      )
                    : 0
                }%`,
              }}
            ></div>
          </div>

          {/* SQL Solved */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-[var(--text-muted)] font-mono">SQL Solved</span>

            <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {loading ? "..." : stats.sqlSolved}
            </span>
          </div>

          <div className="mt-2 h-2 w-full bg-[var(--bg-muted)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
              style={{
                width: `${
                  stats.sqlQuestions > 0
                    ? Math.min(
                        (stats.sqlSolved / stats.sqlQuestions) * 100,
                        100,
                      )
                    : 0
                }%`,
              }}
            ></div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
          <span>
            Total: {loading ? "..." : stats.pythonSolved + stats.sqlSolved}{" "}
            solved
          </span>
          <span className="text-[var(--color-success)] font-semibold">Keep going</span>
        </div>
      </div>
    </div>
  );
}
