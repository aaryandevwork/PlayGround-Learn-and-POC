import { useNavigate } from "react-router";
import { BookOpen, Check, CheckCircle2, Gauge } from "lucide-react";

import useStudentDashboard from "../../hooks/useStudentDashboard";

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

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Problem Inventory */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Curriculum Catalog
          </span>
          <div className="w-8 h-8 rounded-lg bg-[#eaedff] flex items-center justify-center text-[#3525cd]">
            <BookOpen size={18} />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-[#131b2e]">
              {loading ? "..." : stats.totalQuestions}
            </span>
            <span className="text-xs text-[#777587]">problems</span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => navigate("/student/questions?type=python")}
              className="px-2 py-0.5 rounded bg-[#eaedff] hover:bg-[#dae2fd] text-xs font-mono font-medium text-[#131b2e] transition-colors"
              title="View Python Questions"
            >
              {loading ? "..." : stats.pythonQuestions} Python
            </button>

            <span className="text-[#c7c4d8] text-xs">•</span>

            <button
              type="button"
              onClick={() => navigate("/student/questions?type=sql")}
              className="px-2 py-0.5 rounded bg-[#eaedff] hover:bg-[#dae2fd] text-xs font-mono font-medium text-[#131b2e] transition-colors"
              title="View SQL Questions"
            >
              {loading ? "..." : stats.sqlQuestions} SQL
            </button>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>Active track: CS-301</span>
          <span className="text-emerald-700 flex items-center gap-0.5 font-semibold">
            Synced <Check size={13} strokeWidth={2.5} />
          </span>
        </div>
      </div>

      {/* Card 2: Completion Pace */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Completion Pace
          </span>

          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[11px] font-semibold">
            All-time
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight text-[#131b2e]">
                {loading ? "..." : stats.totalSolved}
              </span>

              <span className="text-xs text-[#777587]">
                / {stats.totalQuestions} solved
              </span>
            </div>

            <span className="font-mono text-xs font-bold text-[#3525cd]">
              {loading ? "..." : stats.completionPercentage}%
            </span>
          </div>

          <div className="w-full h-2 bg-[#eaedff] rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-[#3525cd] rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(stats.completionPercentage, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>Published questions</span>
          <span className="text-[#3525cd] font-semibold">
            {loading ? "..." : remainingQuestions} remaining
          </span>
        </div>
      </div>

      {/* Card 3: Execution Reliability */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Execution Reliability
          </span>

          <div className="w-8 h-8 rounded-lg bg-[#eaedff] flex items-center justify-center text-[#4648d4]">
            <Gauge size={18} />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-[#131b2e]">
              {loading ? "..." : stats.totalSubmissions}
            </span>

            <span className="text-xs text-[#777587]">submissions</span>
          </div>

          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 font-mono text-xs text-emerald-700">
              <CheckCircle2 size={13} />
              <span className="font-bold">
                {loading ? "..." : stats.acceptanceRate}%
              </span>
              acceptance rate
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>{loading ? "..." : stats.acceptedSubmissions} Accepted</span>
          <span className="font-medium text-[#131b2e]">
            {loading ? "..." : otherSubmissions} Other verdicts
          </span>
        </div>
      </div>

      {/* Card 4: Python & SQL Solved */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Solved by Language
          </span>

          <span className="flex items-center gap-1 text-[#e05600] font-mono text-[11px] font-semibold">
            <span>🔥</span> Progress
          </span>
        </div>

        <div className="mt-4">
          {/* Python Solved */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#777587] font-mono">
              Python Solved
            </span>

            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              {loading ? "..." : stats.pythonSolved}
            </span>
          </div>

          <div className="mt-2 h-2 w-full bg-[#eaedff] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#4f46e5] rounded-full transition-all duration-500"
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
            <span className="text-xs text-[#777587] font-mono">SQL Solved</span>

            <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
              {loading ? "..." : stats.sqlSolved}
            </span>
          </div>

          <div className="mt-2 h-2 w-full bg-[#eaedff] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3525cd] rounded-full transition-all duration-500"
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

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>
            Total: {loading ? "..." : stats.pythonSolved + stats.sqlSolved}{" "}
            solved
          </span>
          <span className="text-emerald-700 font-semibold">Keep going</span>
        </div>
      </div>
    </div>
  );
}
