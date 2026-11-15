import {
  Check,
  Flame,
  Sparkles,
  TerminalSquare,
  Users,
  Zap,
} from "lucide-react";

const RightSideProductPanel = () => {
    return (
        <aside className="relative z-10 space-y-5 pt-3 lg:sticky lg:top-6 lg:col-span-6 lg:pt-4">
          <div className="relative rounded-2xl bg-indigo-100/70 p-4 shadow-sm sm:p-6">
            <div className="absolute -left-2 -top-4 z-10 flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 shadow-lg sm:-left-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <Flame size={21} />
              </div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Practice consistently
                </p>
                <p className="text-sm font-bold text-indigo-700">Build your streak 🔥</p>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl bg-white shadow-lg">
              <div className="flex items-center justify-between bg-indigo-50 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="flex items-center gap-2 rounded bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-indigo-600" />
                  solution.py
                </div>
                <span className="text-[10px] text-slate-500">Python</span>
              </div>

              <div className="overflow-x-auto px-4 py-5 font-mono text-[11px] leading-6 text-slate-700 sm:px-6 sm:text-xs">
                {[
                  ["1", "def two_sum(nums, target):"],
                  ["2", "    lookup = {}"],
                  ["3", "    for i, num in enumerate(nums):"],
                  ["4", "        complement = target - num"],
                  ["5", "        if complement in lookup:"],
                  ["6", "            return [lookup[complement], i]"],
                  ["7", "        lookup[num] = i"],
                  ["8", "    return []"],
                ].map(([line, value]) => (
                  <div key={line} className="flex min-w-max gap-5">
                    <span className="w-4 select-none text-right text-slate-300">{line}</span>
                    <span className={line === "1" || line === "3" || line === "5" ? "text-indigo-700" : ""}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-[10px] text-slate-200">
                <span className="flex items-center gap-2 font-mono">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Python execution
                </span>
                <span className="text-emerald-300">Ready</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end">
              <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 shadow-lg">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Check size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Instant feedback</p>
                  <p className="text-[10px] font-medium text-emerald-600">
                    Run code and check test cases
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-[10px] font-mono text-white shadow">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Isolated code execution environment
            </div>
          </div>

          <div id="features" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <TerminalSquare size={17} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Python Labs</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Practice coding problems in an online editor.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <Zap size={17} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">SQL Practice</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Write queries and validate your results.
              </p>
            </div>
            <div id="community" className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                <Users size={17} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Track Progress</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Review submissions and monitor your learning.
              </p>
            </div>
          </div>

          <p className="flex items-center justify-center gap-2 text-center text-[10px] text-slate-400">
            <Sparkles size={12} className="text-indigo-500" />
            A focused workspace for learning, practicing, and improving
          </p>
        </aside>
    )
}

export default RightSideProductPanel;