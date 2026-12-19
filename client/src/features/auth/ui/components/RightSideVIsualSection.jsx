import {
  Flame,
  Timer,
  CircleCheck,
  Terminal,
  Gauge,
  BadgeCheck,
} from "lucide-react";
import AuthFeatureCard from "./AuthFeatureCard";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const RightSideVisualSection = () => {
  return (
    <div className="flex flex-col items-center justify-center lg:col-span-6 lg:pl-8 xl:col-span-7">
      <div className="flex w-full max-w-xl flex-col items-center">
        {/* Code Editor Card */}
        <div className="relative w-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-dropdown)] sm:p-6">
          {/* Background Glow */}
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-[var(--bg-info-subtle)] opacity-50 blur-2xl" />

          {/* Daily Streak Badge */}
          <div className="absolute -left-3 -top-5 z-20 flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-dropdown)] sm:-left-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-muted)] text-[var(--color-primary)]">
              <Flame size={24} />
            </div>

            <div className="pr-2">
              <div className="text-[11px] text-[var(--text-secondary)]">
                Daily Streak
              </div>
              <div className="text-base font-bold text-[var(--text-primary)]">
                18 Days Active 🔥
              </div>
            </div>
          </div>

          {/* Editor Header */}
          <div className="mb-3 flex items-center justify-between pb-4">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[var(--color-danger)]" />
              <span className="h-3 w-3 rounded-full bg-[var(--color-warning)]" />
              <span className="h-3 w-3 rounded-full bg-[var(--color-success)]" />

              <div className="ml-3 flex items-center gap-2 rounded bg-[var(--bg-muted)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                solution.py
              </div>
            </div>

            <span className="hidden items-center gap-1 text-[11px] text-[var(--text-secondary)] sm:flex">
              <Timer size={14} />
              O(n) time • O(n) space
            </span>
          </div>

          {/* Code Editor Mock */}
          <div className="overflow-x-auto rounded-lg bg-[var(--bg-code-editor)] p-3 font-mono text-xs leading-6 text-[var(--text-code-editor)] sm:p-4 sm:text-[13px]">
            <div className="flex min-w-[380px] gap-5">
              {/* Line Numbers */}
              <div className="select-none text-right text-[var(--text-code-muted)]">
                {Array.from({ length: 9 }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Code */}
              <div className="flex-1">
                <div>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    def
                  </span>{" "}
                  <span className="font-bold text-[var(--text-code-editor)]">
                    two_sum
                  </span>
                  (nums: list[int], target: int) -&gt; list[int]:
                </div>

                <div className="pl-4 text-[var(--text-code-muted)]">
                  seen = {"{}"}
                </div>

                <div className="pl-4">
                  <span className="font-semibold text-[var(--color-secondary)]">
                    for
                  </span>{" "}
                  i, n{" "}
                  <span className="font-semibold text-[var(--color-secondary)]">
                    in
                  </span>{" "}
                  enumerate(nums):
                </div>

                <div className="pl-8 text-[var(--text-code-muted)]">
                  diff = target - n
                </div>

                <div className="pl-8">
                  <span className="font-semibold text-[var(--color-secondary)]">
                    if
                  </span>{" "}
                  diff{" "}
                  <span className="font-semibold text-[var(--color-secondary)]">
                    in
                  </span>{" "}
                  seen:
                </div>

                <div className="pl-12">
                  <span className="font-semibold text-[var(--color-secondary)]">
                    return
                  </span>{" "}
                  [seen[diff], i]
                </div>

                <div className="pl-8 text-[var(--text-code-muted)]">
                  seen[n] = i
                </div>

                <div className="pl-4 italic text-[var(--color-tertiary)]">
                  # Optimal linear runtime passed
                </div>

                <div>
                  <span className="font-semibold text-[var(--color-secondary)]">
                    return
                  </span>{" "}
                  []
                </div>
              </div>
            </div>
          </div>

          {/* Console */}
          <div className="mt-4 flex items-center justify-between pt-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-code-editor-header)] px-3 py-2 font-mono text-xs text-[var(--text-code-editor)] shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-tertiary)]" />
              $ python3 -m unittest -v
            </div>

            <span className="hidden text-[11px] text-[var(--text-secondary)] sm:inline-block">
              Memory: 14.8 MB
            </span>
          </div>

          {/* All Tests Passed Badge */}
          <div className="absolute -bottom-6 -right-2 z-20 flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-dropdown)] sm:-right-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--bg-success-subtle)] text-[var(--color-success)]">
              <CircleCheck size={24} />
            </div>

            <div className="pr-2">
              <div className="text-base font-bold text-[var(--text-primary)]">
                All Tests Passed
              </div>
              <div className="font-mono text-xs text-[var(--color-success)]">
                14/14 test cases (28ms)
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-12 grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
          <AuthFeatureCard
            icon={Terminal}
            title="450+ Labs"
            description="LeetCode & interview-grade data structures."
          />

          <AuthFeatureCard
            icon={Gauge}
            title="Sub-50ms"
            description="Instant sandboxed test container evaluation."
          />

          <AuthFeatureCard
            icon={BadgeCheck}
            title="Peer Reviews"
            description="Learn idiomatic patterns from top solutions."
          />
        </div>

        {/* Testimonial */}
        <div className="mt-4 flex w-full items-start gap-4 rounded-xl border border-[var(--border-default)] bg-[var(--bg-muted)] p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)] font-bold text-[var(--button-primary-text)]">
            MK
          </div>

          <div className="min-w-0">
            <p className="text-sm italic leading-6 text-[var(--text-primary)]">
              “{APP_CONFIG.name} made rigorous algorithmic prep feel natural.
              The isolated runtime and zero-fluff IDE helped me crack my L4
              technical interviews.”
            </p>

            <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Maya K.</strong> •
              CS Junior @ CMU • Incoming SWE Intern
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSideVisualSection;
