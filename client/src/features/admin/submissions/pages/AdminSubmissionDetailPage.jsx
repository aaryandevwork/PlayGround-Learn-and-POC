import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getAdminSubmissionById } from "../services/submissionApi.js";

const AdminSubmissionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchSubmission = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAdminSubmissionById(id);

        if (!ignore) {
          setSubmission(response.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Failed to fetch submission details",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchSubmission();

    return () => {
      ignore = true;
    };
  }, [id]);

  const getVerdictStyle = (verdict) => {
    switch (verdict) {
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

  if (loading) {
    return (
      <div className="p-6 text-center text-[var(--text-secondary)]">
        Loading submission...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 space-y-4">
        <p className="text-[var(--color-danger)]">{error}</p>

        <button
          onClick={() => navigate("/admin/submissions")}
          className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-[var(--text-primary)]"
        >
          Back to Submissions
        </button>
      </div>
    );
  }

  if (!submission) return null;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Submission Details
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Review student submission and execution result.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/submissions")}
          className="rounded-lg border border-[var(--border-default)] px-4 py-2 text-sm text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
        >
          Back
        </button>
      </div>

      {/* Student & Question */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <h2 className="mb-3 font-semibold text-[var(--text-primary)]">
            Student
          </h2>

          <p className="text-[var(--text-primary)]">
            {submission.user?.name || "Unknown"}
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {submission.user?.email || "-"}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <h2 className="mb-3 font-semibold text-[var(--text-primary)]">
            Question
          </h2>

          <p className="text-[var(--text-primary)]">
            {submission.question?.title || "Unknown Question"}
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {submission.question?.difficulty || "-"} |{" "}
            {submission.question?.type || "-"}
          </p>
        </div>
      </div>

      {/* Result */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Verdict</p>

          <div className="mt-3">
            <span
              className={`rounded-lg px-3 py-2 text-sm font-medium ${getVerdictStyle(submission.verdict)}`}
            >
              {submission.verdict?.replaceAll("_", " ")}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Test Cases</p>

          <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            {submission.passedTestCases}/{submission.totalTestCases}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Language</p>

          <p className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            {submission.language?.toUpperCase() || "-"}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5">
          <p className="text-sm text-[var(--text-secondary)]">Submitted At</p>

          <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
            {submission.createdAt
              ? new Date(submission.createdAt).toLocaleString()
              : "-"}
          </p>
        </div>
      </div>

      {/* Code */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div className="border-b border-[var(--border-default)] p-4">
          <h2 className="font-semibold text-[var(--text-primary)]">
            Submitted Code
          </h2>
        </div>

        <pre className="max-h-[600px] overflow-auto bg-[var(--bg-muted)] p-5 text-sm leading-6 text-[var(--text-primary)]">
          <code>{submission.code || "No code available"}</code>
        </pre>
      </div>
    </div>
  );
};

export default AdminSubmissionDetailPage;