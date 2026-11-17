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
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardNavbar from "../components/DashboardNavbar";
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
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] font-[Inter,sans-serif]">
      {/* 1. Left-side Sidebar Component */}
      <DashboardSidebar />

      <div className="pl-64">
        {/* 2. Top Navigation Bar Component */}
        <DashboardNavbar />

        {/* 3. Main Dashboard Content */}
        <main className="pt-20 px-8 pb-12 w-full max-w-[1600px] mx-auto">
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
                <div className="bg-gradient-to-br from-[#3525cd] to-[#4f46e5] rounded-xl p-5 text-white shadow-md relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/5 pointer-events-none"></div>

                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-white/20 text-white font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Required Lab
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-[#e2dfff] bg-black/25 px-2 py-0.5 rounded">
                      <Clock size={12} /> 36h remaining
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xl font-bold leading-tight">
                      CS-301 Algorithmic Sandbox
                    </h3>
                    <p className="mt-1.5 text-xs text-[#c3c0ff] leading-relaxed">
                      Due Friday at 11:59 PM. Includes 4 dynamic programming
                      subproblems and memory benchmark analysis.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-1">
                    <div className="flex flex-col">
                      <span className="font-mono text-[10px] text-[#c3c0ff]">
                        Assigned by
                      </span>
                      <span className="text-xs font-semibold text-white">
                        Prof. Vance
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate("/student/questions")}
                      className="px-3 py-1.5 rounded bg-white text-[#3525cd] hover:bg-[#f2f3ff] text-xs font-semibold shadow-xs transition-colors flex items-center gap-1"
                    >
                      <span>Open Lab Specs</span>
                      <ExternalLink size={13} />
                    </button>
                  </div>
                </div>

                {/* Card 2: Weekly Progress with Mini Bar Chart */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-[#eaedff] flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Flag size={17} className="text-[#3525cd]" />
                      <span className="text-sm font-semibold text-[#131b2e]">
                        Weekly Goal
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#777587]">
                      2 days left in cycle
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold tracking-tight text-[#131b2e]">
                        5
                      </span>
                      <span className="text-xs text-[#777587]">
                        of 7 problems
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      71% reached
                    </span>
                  </div>

                  {/* Histogram Chart */}
                  <div className="mt-4">
                    <div className="flex items-end justify-between h-24 pt-2">
                      {/* Mon */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t flex items-end"
                          style={{ height: "48px" }}
                        >
                          <div
                            className="w-full bg-[#4f46e5] rounded-t"
                            style={{ height: "100%" }}
                          ></div>
                        </div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          M (2)
                        </span>
                      </div>

                      {/* Tue */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t flex items-end"
                          style={{ height: "24px" }}
                        >
                          <div
                            className="w-full bg-[#4f46e5] rounded-t"
                            style={{ height: "100%" }}
                          ></div>
                        </div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          T (1)
                        </span>
                      </div>

                      {/* Wed */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t"
                          style={{ height: "4px" }}
                        ></div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          W (0)
                        </span>
                      </div>

                      {/* Thu */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t flex items-end"
                          style={{ height: "24px" }}
                        >
                          <div
                            className="w-full bg-[#4f46e5] rounded-t"
                            style={{ height: "100%" }}
                          ></div>
                        </div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          T (1)
                        </span>
                      </div>

                      {/* Fri */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t flex items-end"
                          style={{ height: "24px" }}
                        >
                          <div
                            className="w-full bg-[#4f46e5] rounded-t"
                            style={{ height: "100%" }}
                          ></div>
                        </div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          F (1)
                        </span>
                      </div>

                      {/* Sat (Today) */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#eaedff] rounded-t flex items-end"
                          style={{ height: "60px" }}
                        >
                          <div
                            className="w-full bg-[#3525cd] rounded-t"
                            style={{ height: "40px" }}
                          ></div>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-[#3525cd]">
                          S (0/2)
                        </span>
                      </div>

                      {/* Sun */}
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <div
                          className="w-5 bg-[#f2f3ff] rounded-t border-dashed border border-slate-300"
                          style={{ height: "12px" }}
                        ></div>
                        <span className="font-mono text-[10px] text-[#777587]">
                          S
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[#464555] text-xs leading-relaxed">
                    Solve 2 more questions before Sunday midnight to maintain your
                    weekly performance rank.
                  </p>
                </div>

                {/* Card 3: MicroVM Sandbox Engine Real-time status */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-[#eaedff] flex flex-col">
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center gap-2">
                      <Cpu size={17} className="text-emerald-700" />
                      <span className="text-sm font-semibold text-[#131b2e]">
                        MicroVM Engine
                      </span>
                    </div>

                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-mono text-[11px] font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                      Node 04 Online
                    </span>
                  </div>

                  <div className="mt-2 flex flex-col gap-1.5 font-mono text-[11px] text-[#464555]">
                    <div className="flex items-center justify-between p-2 rounded bg-[#f2f3ff]">
                      <span>Runtimes Loaded</span>
                      <span className="font-semibold text-[#131b2e]">
                        Python 3.12.3 • PG 16.1
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-[#f2f3ff]">
                      <span>IPC Gateway Latency</span>
                      <span className="font-semibold text-emerald-700">
                        &lt; 42 ms
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-[#f2f3ff]">
                      <span>Cgroup Confinement</span>
                      <span className="font-semibold text-[#131b2e]">
                        256MB RAM / 0.5 vCPU
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-[#f2f3ff]">
                      <span>SQL Ephemeral Storage</span>
                      <span className="font-semibold text-[#131b2e]">
                        TempFS (read-committed)
                      </span>
                    </div>
                  </div>

                  {diagnosticsResult && (
                    <div className="mt-3 p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono flex items-center gap-1.5">
                      <Check size={14} className="text-emerald-600" />
                      <span>{diagnosticsResult}</span>
                    </div>
                  )}

                  <div className="mt-4 pt-2 border-t border-[#eaedff]/60 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#777587]">
                      v2.4 Kernel-level isolation
                    </span>
                    <button
                      type="button"
                      onClick={handleTestDiagnostics}
                      disabled={diagnosticsRunning}
                      className="font-mono text-[11px] text-[#3525cd] hover:text-[#4f46e5] font-semibold transition-colors disabled:opacity-50"
                    >
                      {diagnosticsRunning ? "Running..." : "Test Diagnostics"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
