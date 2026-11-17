import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  Code2,
  Database,
  Layers,
  GitBranch,
  LineChart,
  Terminal,
  RotateCcw,
  AlertCircle,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const initialChallenges = [
  {
    id: "two-sum",
    title: "Two Sum Array Search",
    track: "python",
    difficulty: "Easy",
    difficultyBg: "bg-[#ECFDF5] text-[#059669]",
    engine: "Python 3.12",
    topic: "Arrays & HashMaps",
    testsInfo: "32/32 tests passing",
    stats: "94.2% Acceptance",
    lastRun: "14 mins ago",
    lastRunStatus: null,
    actionText: "Continue",
    actionType: "primary",
    link: "/student/python",
    icon: Code2,
    iconColor: "text-[#3525cd]",
  },
  {
    id: "dept-salaries",
    title: "Aggregating Department Salaries",
    track: "sql",
    difficulty: "Medium",
    difficultyBg: "bg-[#FFFBEB] text-[#D97706]",
    engine: "PostgreSQL 16",
    topic: "Window Functions",
    testsInfo: "Failed test #9 (Tie-breaker logic)",
    isError: true,
    stats: "8/12 passing",
    lastRun: "2 hours ago",
    lastRunStatus: "Exit Code 1",
    actionText: "Debug",
    actionType: "secondary",
    link: "/student/sql",
    icon: Database,
    iconColor: "text-[#4648d4]",
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses Stack",
    track: "python",
    difficulty: "Easy",
    difficultyBg: "bg-[#ECFDF5] text-[#059669]",
    engine: "Python 3.12",
    topic: "Stacks & Queues",
    testsInfo: "24/24 tests verified",
    stats: "Runtime: 28ms",
    lastRun: "Yesterday",
    lastRunStatus: "Ready to submit",
    actionText: "Continue",
    actionType: "primary",
    link: "/student/python",
    icon: Layers,
    iconColor: "text-[#3525cd]",
  },
  {
    id: "binary-tree-path",
    title: "Recursive Binary Tree Path",
    track: "python",
    difficulty: "Hard",
    difficultyBg: "bg-[#FEF2F2] text-[#DC2626]",
    engine: "Python 3.12",
    tag: "Recommended Lab",
    topic: "Trees & Recursion",
    testsInfo: "Not Started",
    stats: "Estimated: 45 mins",
    lastRun: "Lab 4 Prep",
    lastRunStatus: "Due Oct 28",
    actionText: "Solve",
    actionType: "outline",
    link: "/student/python",
    icon: GitBranch,
    iconColor: "text-[#3525cd]",
  },
  {
    id: "active-users-mau",
    title: "Active Monthly Users (MAU)",
    track: "sql",
    difficulty: "Medium",
    difficultyBg: "bg-[#FFFBEB] text-[#D97706]",
    engine: "PostgreSQL 16",
    topic: "Analytics & Group By",
    testsInfo: "15/15 tests passing",
    stats: "Cost: 1.14 units",
    lastRun: "3 days ago",
    lastRunStatus: "Draft saved",
    actionText: "Continue",
    actionType: "primary",
    link: "/student/sql/question",
    icon: LineChart,
    iconColor: "text-[#4648d4]",
  },
];

export default function ContinuePracticing() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [scratchpadInput, setScratchpadInput] = useState(
    "q.appendleft(5); list(q)"
  );
  const [scratchpadOutput, setScratchpadOutput] = useState(
    "[5, 10, 20, 30] # eval time 0.8ms"
  );
  const navigate = useNavigate();

  const filteredChallenges = initialChallenges.filter((challenge) => {
    if (activeFilter === "python") return challenge.track === "python";
    if (activeFilter === "sql") return challenge.track === "sql";
    return true;
  });

  const handleResetScratchpad = () => {
    setScratchpadInput("q.appendleft(5); list(q)");
    setScratchpadOutput("[5, 10, 20, 30] # eval time 0.8ms");
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Section Toolbar */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-[#eaedff] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3525cd]"></span>
            <span className="text-base font-semibold text-[#131b2e]">
              Continue Practicing
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[#eaedff] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${activeFilter === "all"
                  ? "bg-white text-[#3525cd] shadow-xs"
                  : "text-[#464555] hover:text-[#131b2e]"
                }`}
            >
              All ({initialChallenges.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("python")}
              className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${activeFilter === "python"
                  ? "bg-white text-[#3525cd] shadow-xs"
                  : "text-[#464555] hover:text-[#131b2e]"
                }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter("sql")}
              className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${activeFilter === "sql"
                  ? "bg-white text-[#3525cd] shadow-xs"
                  : "text-[#464555] hover:text-[#131b2e]"
                }`}
            >
              SQL
            </button>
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

      {/* Problem Cards List */}
      <div className="flex flex-col gap-3">
        {filteredChallenges.map((challenge) => {
          const Icon = challenge.icon;

          return (
            <div
              key={challenge.id}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-[#eaedff] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#eaedff] flex items-center justify-center shrink-0">
                  <Icon size={20} className={challenge.iconColor} />
                </div>

                <div className="flex flex-col min-w-0">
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

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[#464555] text-xs">
                    <span>{challenge.topic}</span>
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
                    <span className="font-mono text-[11px]">{challenge.stats}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
                <div className="hidden sm:flex flex-col items-end">
                  {challenge.lastRunStatus && (
                    <span
                      className={`font-mono text-[11px] ${challenge.isError ? "text-red-600 font-semibold" : "text-[#777587]"
                        }`}
                    >
                      {challenge.lastRunStatus}
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-[#131b2e]">
                    {challenge.lastRun}
                  </span>
                </div>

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
                  {challenge.actionType === "secondary" ? (
                    <Wrench size={14} />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Scratchpad Preview */}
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
              <span className="text-emerald-400 font-semibold">import</span> deque
            </p>
            <p className="text-slate-300">&gt;&gt;&gt; q = deque([10, 20, 30])</p>
            <p className="text-slate-300">
              &gt;&gt;&gt; q.appendleft(5); list(q)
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
