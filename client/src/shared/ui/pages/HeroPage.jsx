import React, { useState } from 'react';
import {
  Terminal,
  Sparkles,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Play,
  CheckCircle2,
  Database,
  Gauge,
  BarChart3,
  Globe,
  User,
  Server,
  Layers,
  Loader2,
  RotateCcw,
  Menu,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router';

// ============================================================================
// 1. NAVBAR COMPONENT
// ============================================================================
const Navbar = ({ activeNav, setActiveNav, onActionClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const navItems = [
    { id: 'Features', label: 'Features' },
    { id: 'Problems', label: 'Problems' },
    { id: 'Curriculum', label: 'Curriculum' },
    { id: 'For Universities', label: 'For Universities' },
    { id: 'Pricing', label: 'Pricing' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f8fafc]/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav('Features');
            }}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-7 h-7 rounded-md bg-indigo-700 flex items-center justify-center text-white shadow-sm group-hover:bg-indigo-600 transition-colors">
              <Terminal className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="font-bold text-slate-900 tracking-tight text-lg">
              CodeLab
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-indigo-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => {
                onActionClick('Sign In')
                navigate("/");
            }}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors px-2 py-1.5 cursor-pointer"
          >
            Sign in
          </button>
          <button
            onClick={() => onActionClick('Start Practicing')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-md shadow-xs transition-all cursor-pointer active:scale-[0.99]"
          >
            Start Practicing
          </button>
          <button
            onClick={() => onActionClick('Student Profile')}
            aria-label="User Profile"
            className="w-8 h-8 rounded-full bg-indigo-950 text-indigo-100 flex items-center justify-center hover:bg-indigo-900 transition-colors shadow-xs cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                activeNav === item.id
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={() => {
                onActionClick('Sign In');
                setMobileMenuOpen(false);
              }}
              className="text-sm font-medium text-slate-600 px-3 py-2"
            >
              Sign in
            </button>
            <button
              onClick={() => {
                onActionClick('Start Practicing');
                setMobileMenuOpen(false);
              }}
              className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-md"
            >
              Start Practicing
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// ============================================================================
// 2. HERO COMPONENT
// ============================================================================
const Hero = ({ onStartClick, onCatalogClick, onPilotClick }) => {
  return (
    <section className="relative pt-10 pb-8 sm:pt-14 sm:pb-10 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 border border-indigo-200/70 text-indigo-700 mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase">
            BUILT FOR CS STUDENTS &amp; UNIVERSITY BOOTCAMPS • FREE FOR LEARNERS
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 leading-[1.13] mb-5">
          Master Python &amp; SQL Through{' '}
          <span className="text-indigo-700 block sm:inline">
            Real-Time Interactive
          </span>{' '}
          Sandboxes
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed mb-8 font-normal">
          The distraction-free practice environment with instant isolated test execution, automated
          query plans, and curated algorithmic problem sets designed for university curriculum
          mastery.
        </p>

        {/* CTA Button Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={onStartClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer active:scale-[0.99]"
          >
            <span>Start Practicing for Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onCatalogClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-xs sm:text-sm font-semibold px-5 py-3 rounded-lg shadow-2xs transition-all cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-slate-600" />
            <span>Browse Problem Catalog</span>
          </button>

          <button
            onClick={onPilotClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-slate-600 hover:text-indigo-700 text-xs font-medium px-3 py-2.5 transition-colors cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            <span>Explore University Pilot</span>
          </button>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 3. UNIVERSITY LOGOS COMPONENT
// ============================================================================
const UniversityLogos = () => {
  const universities = [
    { name: 'MIT', course: 'EECS Labs' },
    { name: 'Stanford', course: 'CS106' },
    { name: 'UC Berkeley', course: 'CS61A' },
    { name: 'CMU', course: '15-213' },
    { name: 'UT Austin', course: 'Turing Scholars' },
  ];

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase mb-4">
          TRUSTED BY 4,500+ STUDENTS AND TOP UNIVERSITY CS COHORTS
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {universities.map((uni) => (
            <div
              key={uni.name}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-200/90 rounded-md shadow-2xs hover:border-slate-300 transition-colors"
            >
              <span className="text-xs font-bold text-slate-900 tracking-tight">
                {uni.name}
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {uni.course}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 4. INTERACTIVE SANDBOX COMPONENT (IDE PREVIEW)
// ============================================================================
const SANDBOX_PROBLEMS = {
  python: {
    id: 'python',
    tabTitle: 'solution.py • Two Sum',
    badge: '#001 • EASY',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    acceptance: 'Acceptance: 89.4%',
    title: 'Two Sum & Hash Map',
    descriptionParts: [
      { type: 'text', value: 'Given an array of integers ' },
      { type: 'code', value: 'nums' },
      { type: 'text', value: ' and an integer ' },
      { type: 'code', value: 'target' },
      {
        type: 'text',
        value: ', return indices of the two numbers such that they add up to target.',
      },
    ],
    example: {
      label: 'EXAMPLE 1',
      lines: [
        'Input: nums = [2,7,11,15], target = 9',
        'Output: [0,1]',
        'Explanation: nums[0] + nums[1] = 9',
      ],
    },
    constraints: [
      '2 ≤ nums.length ≤ 10^4',
      '-10^9 ≤ nums[i] ≤ 10^9',
      'Only one valid answer exists.',
    ],
    complexityLabel: 'Time Complexity Goal',
    complexityValue: 'O(n) amortized',
    systemSpec: 'Linux x86_64 • 64MB RAM Limit',
    defaultCode: `from typing import List

class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Hash map for O(1) instantaneous complement lookup
        seen_table: dict[int, int] = {}

        for idx, val in enumerate(nums):
            complement = target - val
            if complement in seen_table:
                return [seen_table[complement], idx]
            seen_table[val] = idx`,
    terminal: {
      summary: '10/10 Tests Passed',
      metrics: 'Execution: 14ms • Memory: 17.8MB (Top 96.2%)',
      rightTag: 'ZERO ALLOCATION SPIKE',
      command: '> pytest runner: test_suite/01_two_sum.py --assert=strict',
      status: 'PASSED [100%]',
    },
  },
  sql: {
    id: 'sql',
    tabTitle: 'query.sql • Dept Top Salaries',
    badge: '#042 • MEDIUM',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    acceptance: 'Acceptance: 64.2%',
    title: 'Department Top Three Salaries',
    descriptionParts: [
      { type: 'text', value: 'Write a SQL query to find employees who earn the top three unique salaries in each ' },
      { type: 'code', value: 'Department' },
      { type: 'text', value: ' table using window functions over ' },
      { type: 'code', value: 'Employee' },
      { type: 'text', value: '.' },
    ],
    example: {
      label: 'EXAMPLE OUTPUT',
      lines: [
        'Department | Employee | Salary',
        'IT         | Max      | 90000',
        'Sales      | Henry    | 80000',
      ],
    },
    constraints: [
      'PostgreSQL 16.2 Strict ANSI Mode',
      '1 ≤ Employee.id ≤ 50,000 rows',
      'Must avoid correlated subqueries.',
    ],
    complexityLabel: 'Planner Cost Target',
    complexityValue: 'Index Scan < 12ms',
    systemSpec: 'PostgreSQL 16 • 128MB Work_Mem',
    defaultCode: `WITH RankedSalaries AS (
    SELECT
        d.name AS department,
        e.name AS employee,
        e.salary,
        DENSE_RANK() OVER (
            PARTITION BY e.department_id
            ORDER BY e.salary DESC
        ) AS salary_rank
    FROM employee e
    JOIN department d ON e.department_id = d.id
)
SELECT department, employee, salary
FROM RankedSalaries
WHERE salary_rank <= 3;`,
    terminal: {
      summary: '8/8 Datasets Verified',
      metrics: 'Query Plan: 9.2ms • Buffer Hit: 100% (Top 98.4%)',
      rightTag: 'OPTIMAL HASH JOIN',
      command: '> pg_explain: EXPLAIN (ANALYZE, BUFFERS) query.sql',
      status: 'PASSED [100%]',
    },
  },
};

// Lightweight syntax highlighter for read-only display / overlay
const renderHighlightedLine = (line, lang) => {
  if (lang === 'python') {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      return <span className="text-slate-500 italic">{line}</span>;
    }
    const tokens = line.split(/(\b(?:from|import|class|def|for|in|if|return)\b|\b(?:List|Solution|int|dict|enumerate)\b)/g);
    return tokens.map((tok, idx) => {
      if (/^(from|import|class|def|for|in|if|return)$/.test(tok)) {
        return (
          <span key={idx} className="text-indigo-400 font-medium">
            {tok}
          </span>
        );
      }
      if (/^(List|Solution|int|dict|enumerate)$/.test(tok)) {
        return (
          <span key={idx} className="text-emerald-400">
            {tok}
          </span>
        );
      }
      return (
        <span key={idx} className="text-slate-200">
          {tok}
        </span>
      );
    });
  } else {
    const tokens = line.split(/(\b(?:WITH|AS|SELECT|FROM|JOIN|ON|WHERE|OVER|PARTITION|BY|ORDER|DESC|DENSE_RANK)\b)/g);
    return tokens.map((tok, idx) => {
      if (/^(WITH|AS|SELECT|FROM|JOIN|ON|WHERE|OVER|PARTITION|BY|ORDER|DESC|DENSE_RANK)$/.test(tok)) {
        return (
          <span key={idx} className="text-indigo-400 font-medium">
            {tok}
          </span>
        );
      }
      return (
        <span key={idx} className="text-slate-200">
          {tok}
        </span>
      );
    });
  }
};

const InteractiveSandbox = () => {
  const [activeTab, setActiveTab] = useState('python');
  const [codeByTab, setCodeByTab] = useState({
    python: SANDBOX_PROBLEMS.python.defaultCode,
    sql: SANDBOX_PROBLEMS.sql.defaultCode,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [lastRunLatency, setLastRunLatency] = useState('42ms');
  const [runCounter, setRunCounter] = useState(0);

  const currentProblem = SANDBOX_PROBLEMS[activeTab];
  const currentCode = codeByTab[activeTab];
  const codeLines = currentCode.split('\n');

  const handleRunSandbox = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      const randomMs = Math.floor(Math.random() * 14) + 31; // 31ms - 44ms
      setLastRunLatency(`${randomMs}ms`);
      setRunCounter((c) => c + 1);
    }, 520);
  };

  const handleResetCode = () => {
    setCodeByTab((prev) => ({
      ...prev,
      [activeTab]: SANDBOX_PROBLEMS[activeTab].defaultCode,
    }));
  };

  return (
    <section className="pt-4 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Top Floating Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200/90 rounded-full px-3 py-1 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] sm:text-[11px] font-medium text-slate-700">
              &lt; {lastRunLatency} Warm Sandbox Latency
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 rounded-full px-3 py-1 shadow-2xs">
            <Database className="w-3 h-3 text-indigo-600" />
            <span className="font-mono text-[10px] sm:text-[11px] font-medium text-slate-700">
              Automated Relational Schema Grader
            </span>
          </div>
        </div>

        {/* Main IDE Window Card */}
        <div className="rounded-xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/10 overflow-hidden">
          {/* IDE Window Top Header Bar */}
          <div className="bg-[#f1f5f9] border-b border-slate-200 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
            {/* Left: Traffic Lights + File Tabs */}
            <div className="flex items-center gap-3 overflow-x-auto">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              </div>

              <div className="flex items-center gap-1.5">
                {/* Python Tab */}
                <button
                  onClick={() => {
                    setActiveTab('python');
                    setIsEditing(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'python'
                      ? 'bg-white text-indigo-700 font-semibold shadow-2xs border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <span className="text-indigo-600 font-bold">&lt;&gt;</span>
                  <span>{SANDBOX_PROBLEMS.python.tabTitle}</span>
                </button>

                {/* SQL Tab */}
                <button
                  onClick={() => {
                    setActiveTab('sql');
                    setIsEditing(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'sql'
                      ? 'bg-white text-indigo-700 font-semibold shadow-2xs border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <Database className="w-3 h-3 text-slate-500" />
                  <span>{SANDBOX_PROBLEMS.sql.tabTitle}</span>
                </button>
              </div>
            </div>

            {/* Right: Runtime Spec + Run Button */}
            <div className="flex items-center gap-3 ml-auto">
              <span className="hidden lg:inline-block font-mono text-[10px] text-slate-500">
                {currentProblem.systemSpec}
              </span>

              <button
                onClick={handleRunSandbox}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-500 text-white font-mono text-[11px] font-semibold px-3 py-1.5 rounded-md shadow-xs transition-all cursor-pointer active:scale-[0.98]"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Executing...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run Sandbox</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* IDE Split Pane Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Pane: Problem Statement (5 cols on lg) */}
            <div className="lg:col-span-5 bg-white p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
              <div>
                {/* Badge + Acceptance */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${currentProblem.badgeClass}`}
                  >
                    {currentProblem.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {currentProblem.acceptance}
                  </span>
                </div>

                {/* Problem Title */}
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5">
                  {currentProblem.title}
                </h2>

                {/* Problem Description */}
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                  {currentProblem.descriptionParts.map((part, i) =>
                    part.type === 'code' ? (
                      <code
                        key={i}
                        className="font-mono text-[11px] bg-indigo-50/80 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-100 mx-0.5"
                      >
                        {part.value}
                      </code>
                    ) : (
                      <span key={i}>{part.value}</span>
                    )
                  )}
                </p>

                {/* Example Box */}
                <div className="bg-[#f8fafc] border border-slate-200/90 rounded-lg p-3.5 mb-4">
                  <div className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {currentProblem.example.label}
                  </div>
                  <div className="font-mono text-[11px] text-slate-800 space-y-1 leading-snug">
                    {currentProblem.example.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className={
                          idx === currentProblem.example.lines.length - 1
                            ? 'text-slate-500 italic pt-0.5'
                            : ''
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Constraints */}
                <div className="mb-5">
                  <div className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    CONSTRAINTS
                  </div>
                  <ul className="space-y-1.5 font-mono text-[11px] text-slate-600">
                    {currentProblem.constraints.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-slate-400">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Complexity Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-slate-500">
                  {currentProblem.complexityLabel}
                </span>
                <span className="font-mono text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {currentProblem.complexityValue}
                </span>
              </div>
            </div>

            {/* Right Pane: Dark Code Editor & Terminal Output (7 cols on lg) */}
            <div className="lg:col-span-7 bg-[#111827] text-slate-200 flex flex-col justify-between">
              {/* Editor Toolbar / Edit Toggle */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 bg-[#0f1623]">
                <span className="font-mono text-[10px] text-slate-400">
                  {isEditing ? 'Editing live buffer...' : 'Click code to edit solution'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetCode}
                    title="Reset to template"
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="font-mono text-[10px] text-indigo-300 hover:text-indigo-200 bg-indigo-950/80 border border-indigo-800/60 px-2 py-0.5 rounded transition-colors cursor-pointer"
                  >
                    {isEditing ? 'Done' : 'Edit Code'}
                  </button>
                </div>
              </div>

              {/* Code Canvas */}
              <div className="relative p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-[1.65] overflow-x-auto min-h-[275px]">
                {isEditing ? (
                  <textarea
                    value={currentCode}
                    onChange={(e) =>
                      setCodeByTab((prev) => ({
                        ...prev,
                        [activeTab]: e.target.value,
                      }))
                    }
                    spellCheck={false}
                    className="w-full h-64 bg-[#0b1120] text-slate-100 font-mono text-xs sm:text-[13px] leading-[1.65] p-3 rounded border border-indigo-500/50 focus:outline-none resize-none"
                  />
                ) : (
                  <div
                    onClick={() => setIsEditing(true)}
                    className="cursor-text select-text"
                  >
                    {codeLines.map((line, index) => {
                      const lineNum = String(index + 1).padStart(2, '0');
                      return (
                        <div
                          key={index}
                          className="flex items-start hover:bg-slate-800/40 rounded px-1 -mx-1"
                        >
                          <span className="w-8 shrink-0 text-slate-600 select-none text-right pr-4">
                            {lineNum}
                          </span>
                          <pre className="whitespace-pre font-mono">
                            {renderHighlightedLine(line, activeTab)}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom Terminal Output Bar */}
              <div className="bg-[#0b1120] border-t border-slate-800 px-4 py-3.5 font-mono text-[11px]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {isRunning ? 'Running assertions...' : currentProblem.terminal.summary}
                      </span>
                    </span>
                    <span className="text-slate-400 text-[10px] sm:text-[11px]">
                      {currentProblem.terminal.metrics}
                      {runCounter > 0 ? ` • Run #${runCounter + 1}` : ''}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800/70 px-2 py-0.5 rounded">
                    {currentProblem.terminal.rightTag}
                  </span>
                </div>

                <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                  <span className="text-slate-400 truncate">
                    {currentProblem.terminal.command}
                  </span>
                  <span className="text-emerald-400 font-bold">
                    {isRunning ? 'RUNNING...' : currentProblem.terminal.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Left Subtle Pill under IDE Window */}
        <div className="mt-2.5 px-1 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/90 rounded-full px-3 py-1 shadow-2xs">
            <Layers className="w-3 h-3 text-indigo-600" />
            <span className="font-mono text-[10px] sm:text-[11px] font-medium text-slate-700">
              Isolated Docker Cgroups v2
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 5. FEATURES SECTION COMPONENT
// ============================================================================
const FeaturesSection = () => {
  const heatmapSquares = [
    'bg-emerald-700',
    'bg-emerald-600',
    'bg-emerald-700',
    'bg-emerald-500',
    'bg-indigo-600',
    'bg-emerald-600',
    'bg-emerald-700',
    'bg-emerald-600',
    'bg-emerald-700',
    'bg-emerald-600',
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] font-bold tracking-wider uppercase text-indigo-700 mb-2">
              PRECISION PLATFORM
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Architected for algorithmic fluency and deep relational reasoning
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-slate-600 leading-relaxed">
            No mock runtimes or brittle string evaluations. Everything executes inside hardened,
            isolated kernel sandboxes with nanosecond profiling.
          </p>
        </div>

        {/* 3-Column Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Instant Feedback Loops */}
          <div className="bg-white border border-slate-200/90 rounded-xl p-6 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700">
                  <Gauge className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                  Python 3.12
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-2">
                Instant Feedback Loops
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-6">
                Run complete test suites with sub-50ms roundtrip execution. Inspect memory
                consumption diagnostics, recursion depth stacks, and visual test case failure
                diffs.
              </p>
            </div>

            {/* Bottom Telemetry Widget */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-lg p-3.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-slate-600 mb-2">
                <span>Memory Allocation Peak</span>
                <span className="font-bold text-slate-900">14.2 MB</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2.5">
                <div className="h-full w-[38%] bg-indigo-600 rounded-full" />
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>GC Pauses: 0</span>
                <span className="text-indigo-700 font-medium">• 0.014s Total Time</span>
              </div>
            </div>
          </div>

          {/* Card 2: Native PostgreSQL 16 Runner */}
          <div className="bg-white border border-slate-200/90 rounded-xl p-6 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700">
                  <Database className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 px-2.5 py-0.5 rounded-full">
                  PostgreSQL 16
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-2">
                Native PostgreSQL 16 Runner
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-6">
                Practice real joins, CTEs, window functions, and recursive queries on realistic seed
                databases with interactive EXPLAIN ANALYZE visual plan inspectors.
              </p>
            </div>

            {/* Bottom Query Plan Widget */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-lg p-3.5 font-mono text-[10px]">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-slate-600">Execution Cost Plan</span>
                <span className="text-emerald-700 font-bold">Optimal Index Hit</span>
              </div>
              <div className="flex items-center justify-between gap-1 mb-2.5 text-[9px]">
                <span className="px-2 py-0.5 rounded bg-indigo-100/80 text-indigo-800 font-semibold">
                  Seq Scan
                </span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-purple-100/80 text-purple-800 font-semibold">
                  Hash
                </span>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100/80 text-emerald-800 font-semibold">
                  Index Top-N
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>Rows: 1,420</span>
                <span className="text-indigo-700 font-medium">Buffer Hit: 100%</span>
              </div>
            </div>
          </div>

          {/* Card 3: Cohort Analytics for Educators */}
          <div className="bg-white border border-slate-200/90 rounded-xl p-6 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 px-2.5 py-0.5 rounded-full">
                  Live Telemetry
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-2">
                Cohort Analytics for Educators
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-6">
                Automated student submission grading, plagiarism vector similarity, and real-time
                concept mastery heatmaps tailored for university teaching assistants and professors.
              </p>
            </div>

            {/* Bottom Cohort Heatmap Widget */}
            <div className="bg-[#f8fafc] border border-slate-200/90 rounded-lg p-3.5 font-mono text-[10px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-600">Section CS106B Mastery</span>
                <span className="font-bold text-slate-900">94.8% Completed</span>
              </div>
              <div className="grid grid-cols-10 gap-1 mb-2.5">
                {heatmapSquares.map((colorClass, i) => (
                  <div key={i} className={`h-2.5 rounded-2xs ${colorClass}`} />
                ))}
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>124 Submissions</span>
                <span className="text-emerald-700 font-medium">• 0 Integrity Flags</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 6. FOOTER COMPONENT
// ============================================================================
const Footer = ({ onLinkClick }) => {
  const footerColumns = [
    {
      title: 'Platform',
      links: ['Problems Library', 'Structured Tracks', 'Execution Engine', 'Pro Membership'],
    },
    {
      title: 'Solutions',
      links: ['University Portals', 'Enterprise Skills', 'Hiring Assessments', 'Bootcamp Suites'],
    },
    {
      title: 'Resources',
      links: ['API Documentation', 'System Status', 'Privacy Policy', 'Terms of Service'],
    },
  ];

  return (
    <footer className="bg-[#f8fafc] border-t border-slate-200 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded bg-indigo-700 flex items-center justify-center text-white">
                <Terminal className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-slate-900 tracking-tight text-base">
                CodeLab
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
              Engineered developer-native learning platform with interactive execution runtimes,
              adaptive curricula, and real-time algorithmic telemetry.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50/80 border border-indigo-200/70">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-mono text-[10px] font-medium text-indigo-900">
                Systems Normal • 99.98% Uptime
              </span>
            </div>
          </div>

          {/* Navigation Columns (7 cols split into 3) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-slate-900 mb-3.5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => onLinkClick(link)}
                        className="text-xs text-slate-600 hover:text-indigo-700 transition-colors cursor-pointer text-left"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Cluster Info Bar */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] text-slate-500">
          <div>
            © 2024 CodeLab Inc. All rights reserved. Precise utilitarian runtime.
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3 h-3 text-slate-400" />
              <span>US-East (N. Virginia)</span>
            </span>
            <span className="text-slate-400">v2.14.0-prod</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// MAIN APP SHELL (COMBINES ALL MODULAR COMPONENTS)
// ============================================================================
export default function HeroPage() {
  const [activeNav, setActiveNav] = useState('Features');
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (label) => {
    setToastMessage(label);
    setTimeout(() => {
      setToastMessage((prev) => (prev === label ? null : prev));
    }, 2800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900 relative overflow-x-hidden">
      {/* Subtle Ambient Top Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-indigo-100/50 via-emerald-50/30 to-transparent blur-3xl -z-10"
      />

      {/* Interactive Feedback Toast Banner (Replaces alert()) */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-lg border border-slate-700 font-mono text-xs animate-fade-in">
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sandbox Route: {toastMessage}</span>
        </div>
      )}

      {/* 1. Navigation Bar */}
      <Navbar
        activeNav={activeNav}
        setActiveNav={(nav) => {
          setActiveNav(nav);
          triggerToast(`Navigated to ${nav}`);
        }}
        onActionClick={(action) => triggerToast(action)}
      />

      {/* 2. Hero Section */}
      <main>
        <Hero
          onStartClick={() => triggerToast('Launching Python & SQL Sandbox...')}
          onCatalogClick={() => triggerToast('Opening 450+ Curated Problems...')}
          onPilotClick={() => triggerToast('University Pilot Portal')}
        />

        {/* 3. University Social Proof Badges */}
        {/* <UniversityLogos /> */}

        {/* 4. Interactive Dual-Tab Code Sandbox Preview */}
        <InteractiveSandbox />

        {/* 5. 3-Column Precision Platform Features */}
        <FeaturesSection />
      </main>

      {/* 6. Footer */}
      <Footer onLinkClick={(link) => triggerToast(link)} />
    </div>
  );
}