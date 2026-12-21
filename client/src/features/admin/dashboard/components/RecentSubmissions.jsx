import { useState } from "react";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";
import DashboardPanel from "./DashboardPanel";
import Skeleton from "../../../../shared/ui/components/Skeleton";

const statusStyles = {
  Accepted: "bg-emerald-100 text-emerald-700",
  "Wrong Answer": "bg-red-100 text-red-700",
  "Runtime Error": "bg-orange-100 text-orange-700",
  "Time Limit Exceeded": "bg-amber-100 text-amber-700",
  "Output Limit Exceeded": "bg-purple-100 text-purple-700",
};

const verdictLabels = {
  ACCEPTED: "Accepted",
  WRONG_ANSWER: "Wrong Answer",
  RUNTIME_ERROR: "Runtime Error",
  TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  OUTPUT_LIMIT_EXCEEDED: "Output Limit Exceeded",
};

const getVerdictLabel = (verdict) => verdictLabels[verdict] || verdict;

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
      statusStyles[status] || "bg-gray-100 text-gray-700"
    }`}
  >
    {status || "Unknown"}
  </span>
);

const RecentSubmissions = ({ submissions = [], loading = false }) => {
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
    <DashboardPanel
      title="Recent Submissions"
      subtitle="Latest student attempts across Python and SQL."
      action={
        <button
          type="button"
          className="text-xs font-semibold text-indigo-600"
        >
          View All <ArrowUpRight size={13} className="inline" />
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        {["All Submissions", "Python", "SQL", "Accepted"].map((filter) => (
          <button
            key={filter}
            type="button"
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
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr
                  key={index}
                  aria-hidden="true"
                  className="border-b border-[var(--border-default)] last:border-0"
                >
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="mt-1.5 h-3 w-40" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-44" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-14" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-16" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-12" />
                  </td>
                  <td className="px-3 py-4">
                    <Skeleton className="h-4 w-28" />
                  </td>
                </tr>
              ))
            ) : filteredSubmissions.length === 0 ? (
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
                  className="border-b border-[var(--border-default)] transition-colors last:border-0 hover:bg-[var(--bg-muted)]"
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
                    <StatusBadge
                      status={getVerdictLabel(submission.verdict)}
                    />
                  </td>
                  <td className="px-3 py-4 text-sm text-[var(--text-secondary)]">
                    {submission.passedTestCases}/{submission.totalTestCases}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-[var(--text-secondary)]">
                    {formatDate(submission.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardPanel>
  );
};

export default RecentSubmissions;
