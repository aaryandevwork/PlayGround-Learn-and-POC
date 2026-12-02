import {
  Activity,
  ArrowDownToLine,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileCode2,
  GraduationCap,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  SlidersHorizontal,
  TerminalSquare,
  Users,
  XCircle,
} from "lucide-react";

import { useEffect, useState } from "react";
import { getAdminDashboard } from "../services/adminDashboardApi.js";

const getStats = (data) => [
  {
    title: "TOTAL STUDENTS",
    value: data?.totalStudents ?? 0,
    description: "Registered students",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "QUESTION BANK",
    value: data?.totalQuestions ?? 0,
    description: "Total questions",
    icon: BookOpen,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "PYTHON QUESTIONS",
    value: data?.pythonQuestions ?? 0,
    description: "Python problems",
    icon: TerminalSquare,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "SQL QUESTIONS",
    value: data?.sqlQuestions ?? 0,
    description: "SQL problems",
    icon: Database,
    color: "bg-sky-100 text-sky-700",
  },
  {
    title: "SUBMISSIONS",
    value: data?.totalSubmissions ?? 0,
    description: "Total attempts",
    icon: ClipboardCheck,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const quickActions = [
  {
    title: "Create New Question",
    description: "Add Python or SQL questions",
    icon: Plus,
    path: "/admin/questions/create",
    primary: true,
  },
  {
    title: "Manage Questions",
    description: "Edit and publish questions",
    icon: SlidersHorizontal,
    path: "/admin/questions",
  },
  {
    title: "View Students",
    description: "Manage student accounts",
    icon: Users,
    path: "/admin/users",
  },
  {
    title: "View Submissions",
    description: "Review student attempts",
    icon: FileCode2,
    path: "/admin/submissions",
  },
];

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)]">
          {item.title}
        </p>

        <div className={`rounded-lg p-2 ${item.color}`}>
          <Icon size={18} />
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-bold text-[var(--text-primary)]">
        {item.value}
      </h2>

      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        {item.description}
      </p>
    </div>
  );
}

function Panel({ title, subtitle, children, action }) {
  return (
    <section className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)]">{title}</h2>

          {subtitle && (
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

function StatusBadge({ status }) {
  const statusStyles = {
    Accepted: "bg-emerald-100 text-emerald-700",
    "Wrong Answer": "bg-red-100 text-red-700",
    "Runtime Error": "bg-orange-100 text-orange-700",
    "Time Limit Exceeded": "bg-amber-100 text-amber-700",
    "Output Limit Exceeded": "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}

function getVerdictLabel(verdict) {
  const verdictLabels = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
    OUTPUT_LIMIT_EXCEEDED: "Output Limit Exceeded",
  };

  return verdictLabels[verdict] || verdict;
}

function formatDate(date) {
  if (!date) return "-";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function RecentSubmissions({ submissions = [] }) {
  const [activeFilter, setActiveFilter] = useState("All Submissions");

  const filteredSubmissions = submissions.filter((submission) => {
    switch (activeFilter) {
      case "Python":
        return submission.question?.type === "python";

      case "SQL":
        return submission.question?.type === "sql";

      case "Accepted":
        return submission.verdict === "ACCEPTED";

      default:
        return true;
    }
  });

  return (
    <Panel
      title="Recent Submissions"
      subtitle="Latest student attempts across Python and SQL."
      action={
        <button className="text-xs font-semibold text-indigo-600">
          View All <ArrowUpRight size={13} className="inline" />
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {["All Submissions", "Python", "SQL", "Accepted"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-md px-3 py-1.5 text-[11px] font-medium ${
              activeFilter === filter
                ? "bg-indigo-700 text-white"
                : "bg-[var(--bg-muted)] text-[var(--text-secondary)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--border-default)]">
        <table className="w-full min-w-[750px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-default)] bg-[var(--bg-muted)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-3 py-3">Student</th>
              <th className="px-3 py-3">Question</th>
              <th className="px-3 py-3">Type</th>
              <th className="px-3 py-3">Language</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Test Cases</th>
              <th className="px-3 py-3">Submitted At</th>
            </tr>
          </thead>

          <tbody>
            {filteredSubmissions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-12 text-center">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--bg-muted)]">
                      <ClipboardCheck
                        size={26}
                        className="text-[var(--text-muted)]"
                      />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                      {submissions.length === 0
                        ? "No submissions available"
                        : "No matching submissions"}
                    </p>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {submissions.length === 0
                        ? "Student submissions will appear here."
                        : `No submissions found for ${activeFilter}. Try another filter.`}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredSubmissions.map((submission) => (
                <tr
                  key={submission._id}
                  className="border-b border-[var(--border-default)] last:border-0 hover:bg-[var(--bg-muted)] transition-colors"
                >
                  <td className="px-3 py-4">
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {submission.user?.name || "Unknown Student"}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {submission.user?.email}
                    </p>
                  </td>

                  <td className="px-3 py-4 text-sm text-[var(--text-primary)]">
                    {submission.question?.title || "Question unavailable"}
                  </td>

                  <td className="px-3 py-4 text-sm capitalize text-[var(--text-secondary)]">
                    {submission.question?.type || "-"}
                  </td>

                  <td className="px-3 py-4 text-sm capitalize text-[var(--text-secondary)]">
                    {submission.language || "-"}
                  </td>

                  <td className="px-3 py-4">
                    <StatusBadge status={getVerdictLabel(submission.verdict)} />
                  </td>

                  <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">
                    {submission.passedTestCases}/{submission.totalTestCases}
                  </td>

                  <td className="px-3 py-4 text-sm text-[var(--text-secondary)] whitespace-nowrap">
                    {formatDate(submission.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function QuestionOverview({ data }) {
  const difficulty = [
    {
      name: "Easy",
      count: data?.easy ?? 0,
      color: "bg-emerald-400",
    },
    {
      name: "Medium",
      count: data?.medium ?? 0,
      color: "bg-indigo-500",
    },
    {
      name: "Hard",
      count: data?.hard ?? 0,
      color: "bg-violet-400",
    },
  ];

  const totalQuestions =
    (data?.easy ?? 0) + (data?.medium ?? 0) + (data?.hard ?? 0);

  return (
    <Panel
      title="Question Overview"
      subtitle="Question distribution by difficulty"
      action={<BookOpen size={18} className="text-indigo-600" />}
    >
      <div className="rounded-lg bg-[var(--bg-muted)] p-4">
        <p className="text-xs text-[var(--text-secondary)]">Total Questions</p>
        <h2 className="mt-1 text-3xl font-bold text-[var(--text-primary)]">
          {totalQuestions}
        </h2>
      </div>

      <div className="mt-5 space-y-4">
        {difficulty.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
              <span className="text-sm text-[var(--text-secondary)]">
                {item.name}
              </span>
            </div>

            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {item.count}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-default)] pt-4">
        <div>
          <p className="text-xs text-[var(--text-secondary)]">Published</p>
          <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
            {data?.published ?? 0}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--text-secondary)]">Drafts</p>
          <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
            {data?.drafts ?? 0}
          </p>
        </div>
      </div>
    </Panel>
  );
}

function ExecutionServices() {
  const services = [
    {
      title: "Python Execution",
      description: "Docker-based code execution",
      icon: TerminalSquare,
    },
    {
      title: "PostgreSQL",
      description: "SQL query execution environment",
      icon: Database,
    },
  ];

  return (
    <Panel
      title="Execution Services"
      subtitle="Execution environment overview"
      action={<Activity size={18} className="text-emerald-600" />}
    >
      <div className="space-y-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.title}
              className="rounded-lg border border-[var(--border-default)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon size={17} className="text-indigo-600" />
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {service.title}
                  </span>
                </div>

                <span className="rounded-full bg-[var(--bg-muted)] px-2 py-1 text-[10px] text-[var(--text-secondary)]">
                  Not connected
                </span>
              </div>

              <p className="mt-2 text-[11px] text-[var(--text-secondary)]">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function ActivityFeed() {
  return (
    <Panel
      title="Platform Activity"
      subtitle="Recent administrative activities"
      action={<MoreHorizontal size={18} />}
    >
      <div className="flex min-h-28 flex-col items-center justify-center rounded-lg bg-[var(--bg-muted)] p-5 text-center">
        <Activity size={22} className="text-indigo-600" />

        <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
          No recent activity
        </p>

        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Platform activities will appear here when available.
        </p>
      </div>
    </Panel>
  );
}

export default function AdminDashboardPage() {
  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getAdminDashboard();

        setDashboardData(response.data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);

        setError(
          error.response?.data?.message || "Failed to load dashboard data",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = getStats(dashboardData?.stats);

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen space-y-5 bg-[var(--bg-app)] p-4 sm:p-6 lg:p-8">
      {/* Top Search Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />

          <input
            type="search"
            placeholder="Search questions, students, submissions..."
            className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] pl-10 pr-4 text-xs text-[var(--text-primary)] outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-2">
            <Settings2 size={18} />
          </button>

          <button className="relative rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-2">
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-600" />
          </button>

          <button className="rounded-lg bg-indigo-700 p-2 text-white">
            <Users size={18} />
          </button>
        </div>
      </div>

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              Welcome back, Admin!
            </h1>

            <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-semibold text-indigo-700">
              ● PLAYGROUND ADMIN
            </span>
          </div>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Here's an overview of your coding practice platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs">
            <CalendarDays size={16} className="text-indigo-600" />
            {today}
          </div>

          <button
            onClick={() => window.print()}
            className="flex h-10 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold"
          >
            <ArrowDownToLine size={15} />
            Export
          </button>

          <button
            onClick={() => handleNavigation("/admin/questions/create")}
            className="flex h-10 items-center gap-2 rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white hover:bg-indigo-800"
          >
            <Plus size={16} />
            Create Question
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {loading ? (
          <p>Loading statistics...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          stats.map((item, index) => <StatCard key={index} item={item} />)
        )}
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              onClick={() => handleNavigation(item.path)}
              className="flex min-h-24 items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`rounded-lg p-3 ${
                  item.primary
                    ? "bg-indigo-700 text-white"
                    : "bg-indigo-100 text-indigo-700"
                }`}
              >
                <Icon size={20} />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>

              <ArrowUpRight
                size={15}
                className="ml-auto shrink-0 text-[var(--text-muted)]"
              />
            </button>
          );
        })}
      </section>

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-[1.8fr_0.9fr]">
        {/* Left Column */}
        <div className="space-y-5">
          <RecentSubmissions
            submissions={dashboardData?.recentSubmissions || []}
          />

          <Panel
            title="Submission Activity"
            subtitle="Submission trends will appear here after connecting historical data."
          >
            <div className="flex h-36 items-center justify-center rounded-lg bg-[var(--bg-muted)]">
              <div className="text-center">
                <Activity size={28} className="mx-auto text-indigo-500" />
                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  Analytics coming soon
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Historical submission data is required.
                </p>
              </div>
            </div>
          </Panel>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          <QuestionOverview data={dashboardData?.questionOverview} />
          <ExecutionServices />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
