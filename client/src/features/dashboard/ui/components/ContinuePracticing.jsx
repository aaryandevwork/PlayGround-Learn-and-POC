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

import { useState } from "react";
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
import useContinuePracticing from "../../hooks/useContinuePracticing";
import Skeleton from "../../../../shared/ui/components/Skeleton";

function ContinuePracticingSkeleton() {
  return (
    <div
      className="flex flex-col gap-3"
      aria-busy="true"
      aria-label="Loading practice challenges"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-4 min-w-0 flex-1">
            <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
            <div className="flex flex-col gap-2 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-5 w-48 max-w-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-20" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-3.5 w-44" />
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="h-3.5 w-20" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
            <Skeleton className="h-9 w-24 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Mapping helpers ─────────────────────────────────────────────────────────

const ICON_MAP = {
  python: { icon: Code2, iconColor: "text-[var(--color-primary)]" },
  sql: { icon: Database, iconColor: "text-[var(--color-secondary)]" },
};

const DIFFICULTY_MAP = {
  easy: {
    label: "Easy",
    bg: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
  },
  medium: {
    label: "Medium",
    bg: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  },
  hard: {
    label: "Hard",
    bg: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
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

  const { questions, loading, error } = useContinuePracticing();

  const [activeFilter, setActiveFilter] = useState("all");

  const [scratchpadInput] = useState("q.appendleft(5); list(q)");

  const [scratchpadOutput, setScratchpadOutput] = useState(
    "[5, 10, 20, 30] # eval time 0.8ms",
  );

  const challenges = questions.map(mapQuestion);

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
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" />
            <span className="text-base font-semibold text-[var(--text-primary)]">
              Continue Practicing
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[var(--bg-muted)] p-1 rounded-lg">
            {["all", "python", "sql"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${
                  activeFilter === f
                    ? "bg-[var(--bg-surface)] text-[var(--color-primary)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
          className="flex items-center gap-1 text-xs font-mono font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
        >
          <span>Browse Complete Library</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* ── Problem Cards ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {/* Loading */}
        {loading && <ContinuePracticingSkeleton />}

        {/* Error */}
        {!loading && error && (
          <div className="bg-[var(--bg-danger-subtle)] border border-[var(--color-danger)] rounded-xl p-4 text-sm text-[var(--color-danger)] font-mono flex items-center gap-2">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredChallenges.length === 0 && (
          <div className="bg-[var(--bg-surface)] rounded-xl p-6 text-center text-sm text-[var(--text-muted)] font-mono border border-[var(--border-default)]">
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
                className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] hover:shadow-md transition-all border border-[var(--border-default)] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Left — icon + meta */}
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[var(--bg-muted)] flex items-center justify-center shrink-0">
                    <Icon size={20} className={challenge.iconColor} />
                  </div>

                  <div className="flex flex-col min-w-0">
                    {/* Title row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold text-[var(--text-primary)] truncate">
                        {challenge.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold ${challenge.difficultyBg}`}
                      >
                        {challenge.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-primary)] text-[11px] font-mono">
                        {challenge.engine}
                      </span>
                      {challenge.tag && (
                        <span className="px-2 py-0.5 rounded bg-[var(--bg-info-subtle)] text-[var(--color-primary)] text-[11px] font-mono font-semibold">
                          {challenge.tag}
                        </span>
                      )}
                    </div>

                    {/* Sub-row */}
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[var(--text-secondary)] text-xs">
                      <span className="truncate max-w-[260px]">
                        {challenge.topic}
                      </span>
                      <span className="text-[var(--border-strong)]">•</span>
                      {challenge.isError ? (
                        <span className="font-mono text-[11px] text-[var(--color-danger)] flex items-center gap-1 font-medium">
                          <AlertCircle size={13} /> {challenge.testsInfo}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[var(--color-success)] flex items-center gap-1 font-medium">
                          <CheckCircle2 size={13} /> {challenge.testsInfo}
                        </span>
                      )}
                      <span className="text-[var(--border-strong)]">•</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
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
                        className={`font-mono text-[11px] ${
                          challenge.isError
                            ? "text-[var(--color-danger)] font-semibold"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {challenge.lastRunStatus}
                      </span>
                      {challenge.lastRun && (
                        <span className="font-mono text-[11px] text-[var(--text-primary)]">
                          {challenge.lastRun}
                        </span>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate(challenge.link)}
                    className={`px-4 py-2 rounded text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.99] ${
                      challenge.actionType === "primary"
                        ? "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--button-primary-text)]"
                        : challenge.actionType === "secondary"
                          ? "bg-[var(--bg-muted)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] border border-[var(--border-default)]"
                          : "bg-[var(--button-secondary-bg)] hover:bg-[var(--bg-hover)] text-[var(--button-secondary-text)] border border-[var(--border-default)]"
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
      <div className="bg-[var(--bg-surface)] rounded-xl p-4 shadow-[var(--shadow-card)] border border-[var(--border-default)]">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-[var(--color-primary)]" />
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Interactive Scratchpad
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[var(--bg-muted)] font-mono text-[11px] text-[var(--text-primary)]">
              Auto-evaluate
            </span>
            <button
              type="button"
              onClick={handleResetScratchpad}
              className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
              title="Reset Scratchpad"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div className="bg-[var(--bg-code-editor)] rounded-lg p-4 font-mono text-xs text-[var(--text-code-editor)] shadow-inner">
          <div className="flex items-center justify-between text-[var(--text-code-muted)] text-[11px] pb-2 border-b border-[var(--border-default)]/40">
            <span># Fast Python REPL Test</span>
            <span className="text-[var(--color-tertiary)]">Mem: 14.2 MB</span>
          </div>
          <div className="mt-3 space-y-1">
            <p className="text-[var(--text-code-editor)]">
              &gt;&gt;&gt;{" "}
              <span className="text-[var(--color-tertiary)] font-semibold">from</span>{" "}
              collections{" "}
              <span className="text-[var(--color-tertiary)] font-semibold">import</span>{" "}
              deque
            </p>
            <p className="text-[var(--text-code-editor)]">
              &gt;&gt;&gt; q = deque([10, 20, 30])
            </p>
            <p className="text-[var(--text-code-editor)]">&gt;&gt;&gt; {scratchpadInput}</p>
            <p className="text-[var(--color-tertiary)] pt-1 font-semibold">
              {scratchpadOutput}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
