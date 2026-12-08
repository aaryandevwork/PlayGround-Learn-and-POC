/**
 * ContinuePracticing
 * Fetches questions from GET /questions and renders practice cards,
 * filter pills, and the interactive scratchpad preview.
 *
 * API response shape:
 * {
 *   success: bool,
 *   data: [{ _id, title, type, difficulty, description, ... }]
 * }
 */

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  Code2,
  Database,
  Terminal,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { axiosInstance } from "../../../../config/axiosInstance";

// ── Mapping helpers ─────────────────────────────────────────────────────────

const ICON_MAP = {
  python: { icon: Code2, iconColor: "text-[#3525cd]" },
  sql: { icon: Database, iconColor: "text-[#4648d4]" },
};

const DIFFICULTY_MAP = {
  easy: {
    label: "Easy",
    bg: "bg-[#ECFDF5] text-[#059669]",
  },
  medium: {
    label: "Medium",
    bg: "bg-[#FFFBEB] text-[#D97706]",
  },
  hard: {
    label: "Hard",
    bg: "bg-[#FEF2F2] text-[#DC2626]",
  },
};

const ENGINE_MAP = {
  python: "Python 3.12",
  sql: "PostgreSQL 16",
};

/** Convert raw API question object → UI-ready challenge object */
function mapQuestion(q) {
  const type = q.type || "python";
  const diff = DIFFICULTY_MAP[q.difficulty] ?? DIFFICULTY_MAP.easy;
  const { icon, iconColor } = ICON_MAP[type] ?? ICON_MAP.python;

  return {
    id: q._id,
    title: q.title,
    track: type,
    difficulty: diff.label,
    difficultyBg: diff.bg,
    engine: ENGINE_MAP[type] ?? "Python 3.12",
    topic: q.description
      ? q.description.split(".")[0].replace("You are given ", "")
      : type.toUpperCase(),
    testsInfo: "Not Started",
    stats: `${q.constraints?.length ?? 0} constraint${q.constraints?.length === 1 ? "" : "s"}`,
    lastRun: null,
    lastRunStatus: null,
    actionText: "Solve",
    actionType: "outline",
    link:
      type === "sql"
        ? `/student/codeEditor/sql/question?questionId=${q._id}`
        : `/student/codeEditor/python?questionId=${q._id}`,
    icon,
    iconColor,
    isError: false,
    tag: q.isPublished ? null : "Draft",
  };
}

// ─────────────────────────────────────────────────────────────────────────────

export default function ContinuePracticing() {
  const navigate = useNavigate();

  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [scratchpadInput] = useState("q.appendleft(5); list(q)");
  const [scratchpadOutput, setScratchpadOutput] = useState(
    "[5, 10, 20, 30] # eval time 0.8ms"
  );

  useEffect(() => {
    axiosInstance
      .get("/questions")
      .then((res) => {
        const raw = Array.isArray(res.data?.data) ? res.data.data : [];
        setChallenges(raw.map(mapQuestion));
      })
      .catch((err) => {
        console.error("Failed to fetch questions:", err);
        setError(err.message || "Failed to load challenges");
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredChallenges = challenges.filter((c) => {
    if (activeFilter === "python") return c.track === "python";
    if (activeFilter === "sql") return c.track === "sql";
    return true;
  });

  const handleResetScratchpad = () => {
    setScratchpadOutput("[5, 10, 20, 30] # eval time 0.8ms");
  };

  return (
    <div className="flex flex-col gap-4">
      {/* ── Section Toolbar ───────────────────────────────────────────── */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3525cd]" />
            <span className="text-base font-semibold text-[#131b2e]">
              Continue Practicing
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[#eaedff] p-1 rounded-lg">
            {["all", "python", "sql"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${activeFilter === f
                  ? "bg-white text-[#3525cd] shadow-xs"
                  : "text-[#464555] hover:text-[#131b2e]"
                  }`}
              >
                {f === "all"
                  ? `All (${challenges.length})`
                  : f === "python"
                    ? `Python (${challenges.filter((c) => c.track === "python").length})`
                    : `SQL (${challenges.filter((c) => c.track === "sql").length})`}
              </button>
            ))}
          </div>
        </div>

        <Link
          to="/student/questions"
          className="flex items-center gap-1 text-xs font-mono font-semibold text-[#3525cd] hover:text-[#4f46e5] transition-colors"
        >
          <span>Browse Complete Library</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* ── Problem Cards ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <span className="text-sm text-[#777587] font-mono animate-pulse">
              Loading challenges...
            </span>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600 font-mono flex items-center gap-2">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredChallenges.length === 0 && (
          <div className="bg-white rounded-xl p-6 text-center text-sm text-[#777587] font-mono border border-[#eaedff]">
            No challenges found.
          </div>
        )}

        {/* Cards */}
        {!loading &&
          !error &&
          filteredChallenges.map((challenge) => {
            const Icon = challenge.icon;

            return (
              <div
                key={challenge.id}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-[#eaedff] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Left — icon + meta */}
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#eaedff] flex items-center justify-center shrink-0">
                    <Icon size={20} className={challenge.iconColor} />
                  </div>

                  <div className="flex flex-col min-w-0">
                    {/* Title row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-[#131b2e] truncate">
                        {challenge.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold ${challenge.difficultyBg}`}
                      >
                        {challenge.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#eaedff] text-[#131b2e] text-[11px] font-mono">
                        {challenge.engine}
                      </span>
                      {challenge.tag && (
                        <span className="px-2 py-0.5 rounded bg-[#3525cd]/10 text-[#3525cd] text-[11px] font-mono font-semibold">
                          {challenge.tag}
                        </span>
                      )}
                    </div>

                    {/* Sub-row */}
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[#464555] text-xs">
                      <span className="truncate max-w-[260px]">
                        {challenge.topic}
                      </span>
                      <span className="text-[#c7c4d8]">•</span>
                      {challenge.isError ? (
                        <span className="font-mono text-[11px] text-red-600 flex items-center gap-1 font-medium">
                          <AlertCircle size={13} /> {challenge.testsInfo}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-emerald-700 flex items-center gap-1 font-medium">
                          <CheckCircle2 size={13} /> {challenge.testsInfo}
                        </span>
                      )}
                      <span className="text-[#c7c4d8]">•</span>
                      <span className="font-mono text-[11px] text-[#777587]">
                        {challenge.stats}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right — action */}
                <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
                  {challenge.lastRunStatus && (
                    <div className="hidden sm:flex flex-col items-end">
                      <span
                        className={`font-mono text-[11px] ${challenge.isError
                          ? "text-red-600 font-semibold"
                          : "text-[#777587]"
                          }`}
                      >
                        {challenge.lastRunStatus}
                      </span>
                      {challenge.lastRun && (
                        <span className="font-mono text-[11px] text-[#131b2e]">
                          {challenge.lastRun}
                        </span>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate(challenge.link)}
                    className={`px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.99] ${challenge.actionType === "primary"
                      ? "bg-[#3525cd] hover:bg-[#4f46e5] text-white"
                      : challenge.actionType === "secondary"
                        ? "bg-[#f2f3ff] hover:bg-[#eaedff] text-[#131b2e] border border-[#eaedff]"
                        : "bg-[#f2f3ff] hover:bg-[#eaedff] text-[#3525cd] border border-[#dae2fd]"
                      }`}
                  >
                    <span>{challenge.actionText}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
      </div>

      {/* ── Interactive Scratchpad ─────────────────────────────────────── */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff]">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-[#3525cd]" />
            <span className="text-sm font-semibold text-[#131b2e]">
              Interactive Scratchpad
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#eaedff] font-mono text-[11px] text-[#131b2e]">
              Auto-evaluate
            </span>
            <button
              type="button"
              onClick={handleResetScratchpad}
              className="p-1 rounded text-[#777587] hover:text-[#131b2e] hover:bg-[#eaedff] transition-colors"
              title="Reset Scratchpad"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div className="bg-[#1e2433] rounded-lg p-4 font-mono text-xs text-white shadow-inner">
          <div className="flex items-center justify-between text-[#94a3b8] text-[11px] pb-2 border-b border-slate-700/50">
            <span># Fast Python REPL Test</span>
            <span className="text-emerald-400">Mem: 14.2 MB</span>
          </div>
          <div className="mt-3 space-y-1">
            <p className="text-slate-300">
              &gt;&gt;&gt;{" "}
              <span className="text-emerald-400 font-semibold">from</span>{" "}
              collections{" "}
              <span className="text-emerald-400 font-semibold">import</span>{" "}
              deque
            </p>
            <p className="text-slate-300">&gt;&gt;&gt; q = deque([10, 20, 30])</p>
            <p className="text-slate-300">
              &gt;&gt;&gt; {scratchpadInput}
            </p>
            <p className="text-emerald-300 pt-1 font-semibold">
              {scratchpadOutput}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
