import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getAdminSubmissions } from "../services/submissionApi.js";

const VERDICTS = [
  "ACCEPTED",
  "WRONG_ANSWER",
  "RUNTIME_ERROR",
  "TIME_LIMIT_EXCEEDED",
  "OUTPUT_LIMIT_EXCEEDED",
];

const AdminSubmissionsPage = () => {
  const navigate = useNavigate();

  const [submissions, setSubmissions] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalSubmissions: 0,
  });

  const [verdict, setVerdict] = useState("");
  const [language, setLanguage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch submissions
  useEffect(() => {
    let ignore = false;

    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminSubmissions({
          page: currentPage,
          limit: 10,
          verdict: verdict || undefined,
          language: language || undefined,
        });

        if (ignore) return;

        // console.log(response.pagination);

        // Adjust these keys if your backend response structure differs.
        setSubmissions(response.data || []);
        setPagination(
          response.pagination || {
            currentPage: currentPage,
            totalPages: 1,
            totalSubmissions: 0,
          },
        );
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message || "Failed to fetch submissions",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchSubmissions();

    return () => {
      ignore = true;
    };
  }, [currentPage, verdict, language]);

  // Reset page when filters change
  const handleVerdictChange = (value) => {
    setVerdict(value);
    setCurrentPage(1);
  };

  const handleLanguageChange = (value) => {
    setLanguage(value);
    setCurrentPage(1);
  };

  // Navigate to submission details
  const handleViewSubmission = (id) => {
    navigate(`/admin/submissions/${id}`);
  };

  const getVerdictStyle = (value) => {
    switch (value) {
      case "ACCEPTED":
        return "text-green-500 bg-green-500/10";

      case "WRONG_ANSWER":
        return "text-red-500 bg-red-500/10";

      case "RUNTIME_ERROR":
        return "text-orange-500 bg-orange-500/10";

      case "TIME_LIMIT_EXCEEDED":
        return "text-yellow-500 bg-yellow-500/10";

      case "OUTPUT_LIMIT_EXCEEDED":
        return "text-purple-500 bg-purple-500/10";

      default:
        return "text-[var(--text-secondary)] bg-[var(--bg-muted)]";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Submissions
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Monitor and review student submissions.
        </p>
      </div>

      {/* Stats */}
      <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
        <p className="text-sm text-[var(--text-secondary)]">
          Total Submissions
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
          {pagination.total ?? 0}
        </h2>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <select
          value={verdict}
          onChange={(e) => handleVerdictChange(e.target.value)}
          className="rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-2 text-[var(--text-primary)] outline-none"
        >
          <option value="">All Verdicts</option>

          {VERDICTS.map((item) => (
            <option key={item} value={item}>
              {item.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-2 text-[var(--text-primary)] outline-none"
        >
          <option value="">All Languages</option>
          <option value="python">Python</option>
          <option value="sql">SQL</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
        {loading ? (
          <div className="p-10 text-center text-[var(--text-secondary)]">
            Loading submissions...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-[var(--color-danger)]">
            {error}
          </div>
        ) : submissions.length === 0 ? (
          <div className="p-10 text-center text-[var(--text-secondary)]">
            No submissions found.
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="border-b border-[var(--border-default)]">
              <tr className="text-sm text-[var(--text-secondary)]">
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Question</th>
                <th className="px-5 py-4">Language</th>
                <th className="px-5 py-4">Verdict</th>
                <th className="px-5 py-4">Test Cases</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {submissions.map((submission) => (
                <tr
                  key={submission._id}
                  className="border-b border-[var(--border-default)] transition hover:bg-[var(--bg-hover)]"
                >
                  <td className="px-5 py-4">
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {submission.user?.name || "Unknown"}
                    </div>

                    <div className="text-xs text-[var(--text-secondary)]">
                      {submission.user?.email || "-"}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-[var(--text-primary)]">
                    {submission.question?.title || "Unknown Question"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-[var(--bg-muted)] px-2 py-1 text-xs text-[var(--text-primary)]">
                      {submission.language?.toUpperCase()}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-medium ${getVerdictStyle(submission.verdict)}`}
                    >
                      {submission.verdict?.replaceAll("_", " ")}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-[var(--text-primary)]">
                    {submission.passedTestCases}/
                    {submission.totalTestCases}
                  </td>

                  <td className="px-5 py-4 text-sm text-[var(--text-secondary)]">
                    {submission.createdAt
                      ? new Date(submission.createdAt).toLocaleString()
                      : "-"}
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => handleViewSubmission(submission._id)}
                      className="rounded-lg bg-[var(--color-primary)] px-3 py-2 text-sm font-medium text-[var(--button-primary-text)] transition hover:opacity-90"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {!loading && !error && submissions.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-[var(--text-secondary)]">
            Page {currentPage} of {pagination.totalPages || 1}
          </p>

          <div className="flex gap-3">
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <button
              disabled={currentPage >= (pagination.totalPages || 1)}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSubmissionsPage;