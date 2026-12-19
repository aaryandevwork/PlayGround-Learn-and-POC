import {
  Check,
  Flame,
  Sparkles,
  TerminalSquare,
  Users,
  Zap,
} from "lucide-react";

const codeLines = [
  ["1", "def two_sum(nums, target):"],
  ["2", "    lookup = {}"],
  ["3", "    for i, num in enumerate(nums):"],
  ["4", "        complement = target - num"],
  ["5", "        if complement in lookup:"],
  ["6", "            return [lookup[complement], i]"],
  ["7", "        lookup[num] = i"],
  ["8", "    return []"],
];

const RightSideProductPanel = () => {
  return (
    <aside className="relative z-10 space-y-5 pt-3 lg:sticky lg:top-6 lg:col-span-6 lg:pt-4">
      <div className="relative rounded-2xl border border-[var(--border-default)] bg-[var(--bg-muted)] p-4 shadow-[var(--shadow-card)] sm:p-6">
        <div className="absolute -left-2 -top-4 z-10 flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-2.5 shadow-[var(--shadow-dropdown)] sm:-left-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
            <Flame size={21} />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Practice consistently
            </p>
            <p className="text-sm font-bold text-[var(--color-primary)]">
              Build your streak 🔥
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-dropdown)]">
          <div className="flex items-center justify-between bg-[var(--bg-code-editor-header)] px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
            </div>
            <div className="flex items-center gap-2 rounded bg-[var(--bg-code-editor)] px-3 py-1.5 text-xs font-semibold text-[var(--text-code-editor)]">
              <span className="h-2 w-2 rounded-full bg-[var(--color-secondary)]" />
              solution.py
            </div>
            <span className="text-[10px] text-[var(--text-code-muted)]">
              Python
            </span>
          </div>

          <div className="overflow-x-auto bg-[var(--bg-code-editor)] px-4 py-5 font-mono text-[11px] leading-6 text-[var(--text-code-editor)] sm:px-6 sm:text-xs">
            {codeLines.map(([line, value]) => (
              <div key={line} className="flex min-w-max gap-5">
                <span className="w-4 select-none text-right text-[var(--text-code-muted)]">
                  {line}
                </span>
                <span
                  className={
                    line === "1" || line === "3" || line === "5"
                      ? "text-[var(--color-secondary)]"
                      : ""
                  }
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between bg-[var(--bg-code-editor-header)] px-4 py-3 text-[10px] text-[var(--text-code-editor)]">
            <span className="flex items-center gap-2 font-mono">
              <span className="h-2 w-2 rounded-full bg-[var(--color-tertiary)]" />
              Python execution
            </span>
            <span className="text-[var(--color-tertiary)]">Ready</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end">
          <div className="flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-2.5 shadow-[var(--shadow-dropdown)]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-success-subtle)] text-[var(--color-success)]">
              <Check size={22} />
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Instant feedback
              </p>
              <p className="text-[10px] font-medium text-[var(--color-success)]">
                Run code and check test cases
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-code-editor)] px-4 py-2 font-mono text-[10px] text-[var(--text-code-editor)] shadow-[var(--shadow-card)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-tertiary)]" />
          Isolated code execution environment
        </div>
      </div>

      <div id="features" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
            <TerminalSquare size={17} />
          </div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            Python Labs
          </h3>
          <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
            Practice coding problems in an online editor.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]">
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
            <Zap size={17} />
          </div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            SQL Practice
          </h3>
          <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
            Write queries and validate your results.
          </p>
        </div>

        <div
          id="community"
          className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)]"
        >
          <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
            <Users size={17} />
          </div>
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            Track Progress
          </h3>
          <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
            Review submissions and monitor your learning.
          </p>
        </div>
      </div>

      <p className="flex items-center justify-center gap-2 text-center text-[10px] text-[var(--text-muted)]">
        <Sparkles size={12} className="text-[var(--color-primary)]" />A focused
        workspace for learning, practicing, and improving
      </p>
    </aside>
  );
};

export default RightSideProductPanel;
