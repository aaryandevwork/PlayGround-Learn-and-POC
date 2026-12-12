import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  AlarmClock,
  Clock,
  Flag,
  Cpu,
  ExternalLink,
  Check,
  AlertCircle,
} from "lucide-react";
import TotalProblemsBento from "../components/TotalProblemsBento";
import ContinuePracticing from "../components/ContinuePracticing";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [diagnosticsRunning, setDiagnosticsRunning] = useState(false);
  const [diagnosticsResult, setDiagnosticsResult] = useState(null);

  const handleTestDiagnostics = () => {
    setDiagnosticsRunning(true);
    setDiagnosticsResult(null);

    setTimeout(() => {
      setDiagnosticsRunning(false);
      setDiagnosticsResult("All Sandbox MicroVM checks passed (Latency: 18ms)");
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)] font-[Inter,sans-serif] pt-4 px-8 pb-12 w-full max-w-[1600px] mx-auto">
      <div className="flex flex-col gap-6">
        {/* Top Summary Statistics Bento (Requirement 5: Functional Problem Stats) */}
        <TotalProblemsBento />

        {/* Main Content Grid: Stream & Right Sidebar */}
        <div className="grid grid-cols-12 gap-6">
          {/* Middle Continue Practice Section (Requirement 3) */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <ContinuePracticing />
          </div>

          {/* Right Focus & Status Sidebar (Col 4) */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            {/* Card 1: Urgent Assignment Card */}
            <div className="bg-gradient-to-br from-[var(--color-primary-hover)] to-[var(--color-primary)] rounded-xl p-5 text-[var(--button-primary-text)] shadow-md relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/5 pointer-events-none"></div>

              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-white/20 text-[var(--button-primary-text)] font-mono text-[11px] font-semibold uppercase tracking-wider">
                  Required Lab
                </span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-white/90 bg-black/25 px-2 py-0.5 rounded">
                  <Clock size={12} /> 36h remaining
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-bold leading-tight">
                  CS-301 Algorithmic Sandbox
                </h3>
                <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
                  Due Friday at 11:59 PM. Includes 4 dynamic programming
                  subproblems and memory benchmark analysis.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between pt-1">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] text-white/75">
                    Assigned by
                  </span>
                  <span className="text-xs font-semibold text-[var(--button-primary-text)]">
                    Prof. Vance
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/student/questions")}
                  className="px-3 py-1.5 rounded bg-[var(--bg-surface)] text-[var(--color-primary)] hover:bg-[var(--bg-hover)] text-xs font-semibold shadow-xs transition-colors flex items-center gap-1"
                >
                  <span>Open Lab Specs</span>
                  <ExternalLink size={13} />
                </button>
              </div>
            </div>

            {/* Card 2: Weekly Progress with Mini Bar Chart */}
            <div className="bg-[var(--bg-surface)] rounded-xl p-5 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flag size={17} className="text-[var(--color-primary)]" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    Weekly Goal
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  2 days left in cycle
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    5
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">of 7 problems</span>
                </div>
                <span className="font-mono text-xs font-bold text-[var(--color-success)]">
                  71% reached
                </span>
              </div>

              {/* Histogram Chart */}
              <div className="mt-4">
                <div className="flex items-end justify-between h-24 pt-2">
                  {/* Mon */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t flex items-end"
                      style={{ height: "48px" }}
                    >
                      <div
                        className="w-full bg-[var(--color-secondary)] rounded-t"
                        style={{ height: "100%" }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      M (2)
                    </span>
                  </div>

                  {/* Tue */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t flex items-end"
                      style={{ height: "24px" }}
                    >
                      <div
                        className="w-full bg-[var(--color-secondary)] rounded-t"
                        style={{ height: "100%" }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      T (1)
                    </span>
                  </div>

                  {/* Wed */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t"
                      style={{ height: "4px" }}
                    ></div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      W (0)
                    </span>
                  </div>

                  {/* Thu */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t flex items-end"
                      style={{ height: "24px" }}
                    >
                      <div
                        className="w-full bg-[var(--color-secondary)] rounded-t"
                        style={{ height: "100%" }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      T (1)
                    </span>
                  </div>

                  {/* Fri */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t flex items-end"
                      style={{ height: "24px" }}
                    >
                      <div
                        className="w-full bg-[var(--color-secondary)] rounded-t"
                        style={{ height: "100%" }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      F (1)
                    </span>
                  </div>

                  {/* Sat (Today) */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t flex items-end"
                      style={{ height: "60px" }}
                    >
                      <div
                        className="w-full bg-[var(--color-primary)] rounded-t"
                        style={{ height: "40px" }}
                      ></div>
                    </div>
                    <span className="font-mono text-[10px] font-bold text-[var(--color-primary)]">
                      S (0/2)
                    </span>
                  </div>

                  {/* Sun */}
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className="w-5 bg-[var(--bg-muted)] rounded-t border-dashed border border-[var(--border-strong)]"
                      style={{ height: "12px" }}
                    ></div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      S
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[var(--text-secondary)] text-xs leading-relaxed">
                Solve 2 more questions before Sunday midnight to maintain your
                weekly performance rank.
              </p>
            </div>

            {/* Card 3: MicroVM Sandbox Engine Real-time status */}
            <div className="bg-[var(--bg-surface)] rounded-xl p-5 shadow-[var(--shadow-card)] border border-[var(--border-default)] flex flex-col">
              <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-2">
                  <Cpu size={17} className="text-[var(--color-success)]" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    MicroVM Engine
                  </span>
                </div>

                <span className="px-2 py-0.5 rounded bg-[var(--bg-success-subtle)] text-[var(--color-success)] font-mono text-[11px] font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse"></span>
                  Node 04 Online
                </span>
              </div>

              <div className="mt-2 flex flex-col gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                <div className="flex items-center justify-between p-2 rounded bg-[var(--bg-muted)]">
                  <span>Runtimes Loaded</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    Python 3.12.3 • PG 16.1
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[var(--bg-muted)]">
                  <span>IPC Gateway Latency</span>
                  <span className="font-semibold text-[var(--color-success)]">
                    &lt; 42 ms
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[var(--bg-muted)]">
                  <span>Cgroup Confinement</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    256MB RAM / 0.5 vCPU
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-[var(--bg-muted)]">
                  <span>SQL Ephemeral Storage</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    TempFS (read-committed)
                  </span>
                </div>
              </div>

              {diagnosticsResult && (
                <div className="mt-3 p-2 rounded bg-[var(--bg-success-subtle)] border border-[var(--color-success)] text-[var(--color-success)] text-xs font-mono flex items-center gap-1.5">
                  <Check size={14} className="text-[var(--color-success)]" />
                  <span>{diagnosticsResult}</span>
                </div>
              )}

              <div className="mt-4 pt-2 border-t border-[var(--border-default)] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  v2.4 Kernel-level isolation
                </span>
                <button
                  type="button"
                  onClick={handleTestDiagnostics}
                  disabled={diagnosticsRunning}
                  className="font-mono text-[11px] text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-semibold transition-colors disabled:opacity-50"
                >
                  {diagnosticsRunning ? "Running..." : "Test Diagnostics"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
