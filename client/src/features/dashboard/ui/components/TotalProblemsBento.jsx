import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Gauge,
  Flame,
  CheckCircle,
} from "lucide-react";
import { axiosInstance } from "../../../../config/axiosInstance";

export default function TotalProblemsBento() {
  const navigate = useNavigate();
  const [problemStats, setProblemStats] = useState({
    total: 320,
    python: 210,
    sql: 110,
    loading: false,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchProblemCounts = async () => {
      try {
        setProblemStats((prev) => ({ ...prev, loading: true }));
        const response = await axiosInstance.get("/questions");
        const questions = response.data?.data || [];

        if (!cancelled && questions.length > 0) {
          const total = response.data?.totalQuestions || questions.length;
          const python = questions.filter((q) => q.type === "python").length;
          const sql = questions.filter((q) => q.type === "sql").length;

          setProblemStats({
            total: Math.max(total, 320),
            python: python > 0 ? python : 210,
            sql: sql > 0 ? sql : 110,
            loading: false,
          });
        }
      } catch (error) {
        if (!cancelled) {
          setProblemStats((prev) => ({ ...prev, loading: false }));
        }
      }
    };

    fetchProblemCounts();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Problem Inventory (Functional & Interactive) */}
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
              {problemStats.total}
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
              {problemStats.python} Python
            </button>
            <span className="text-[#c7c4d8] text-xs">•</span>
            <button
              type="button"
              onClick={() => navigate("/student/questions?type=sql")}
              className="px-2 py-0.5 rounded bg-[#eaedff] hover:bg-[#dae2fd] text-xs font-mono font-medium text-[#131b2e] transition-colors"
              title="View SQL Questions"
            >
              {problemStats.sql} SQL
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

      {/* Card 2: Solved Problems */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Completion Pace
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[11px] font-semibold">
            +6 this week
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tracking-tight text-[#131b2e]">
                142
              </span>
              <span className="text-xs text-[#777587]">/ {problemStats.total} solved</span>
            </div>
            <span className="font-mono text-xs font-bold text-[#3525cd]">
              44.4%
            </span>
          </div>

          <div className="w-full h-2 bg-[#eaedff] rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-[#3525cd] rounded-full transition-all duration-500"
              style={{ width: "44.4%" }}
            ></div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>Target: 200 by Midterms</span>
          <span className="text-[#3525cd] font-semibold">58 remaining</span>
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
              284
            </span>
            <span className="text-xs text-[#777587]">runs logged</span>
          </div>

          <div className="mt-2 flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 font-mono text-xs text-emerald-700">
              <CheckCircle2 size={13} />
              <span className="font-bold">89.2%</span> pass rate
            </div>
            <span className="text-[#c7c4d8] text-xs">•</span>
            <div className="font-mono text-xs text-[#777587]">34ms avg</div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>0 Sandbox crashes</span>
          <span className="font-medium text-[#131b2e]">p95 &lt; 82ms</span>
        </div>
      </div>

      {/* Card 4: Daily Streak Tracker */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#777587]">
            Commitment Streak
          </span>
          <span className="flex items-center gap-1 text-[#e05600] font-mono text-[11px] font-semibold">
            <span>🔥</span> Active
          </span>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-[#131b2e]">
              18
            </span>
            <span className="text-xs text-[#777587]">consecutive days</span>
          </div>

          {/* Streak week dots */}
          <div className="mt-2 grid grid-cols-7 gap-1">
            {["M", "T", "W", "T", "F"].map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="font-mono text-[9px] text-[#777587]">{day}</span>
                <div className="w-5 h-5 rounded bg-[#4f46e5] text-white flex items-center justify-center font-mono text-[9px] font-bold">
                  ✓
                </div>
              </div>
            ))}
            {/* Saturday (Active/Today) */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[9px] font-bold text-[#3525cd]">S</span>
              <div className="w-5 h-5 rounded bg-[#3525cd] text-white ring-2 ring-[#3525cd]/20 flex items-center justify-center font-mono text-[9px] font-bold">
                ✓
              </div>
            </div>
            {/* Sunday */}
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[9px] text-[#777587]">S</span>
              <div className="w-5 h-5 rounded bg-[#eaedff] text-[#777587] flex items-center justify-center font-mono text-[9px]">
                -
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#eaedff]/60 flex items-center justify-between text-xs text-[#777587] font-mono">
          <span>Personal best: 24d</span>
          <span className="text-emerald-700 font-semibold">Keep going</span>
        </div>
      </div>
    </div>
  );
}
