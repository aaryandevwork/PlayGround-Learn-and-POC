import { useEffect, useState } from "react";
import { axiosInstance } from "../../../../config/axiosInstance"

const verdictStyles = {
  ACCEPTED: "bg-green-100 text-green-700",
  WRONG_ANSWER: "bg-red-100 text-red-700",
  RUNTIME_ERROR: "bg-orange-100 text-orange-700",
  TIME_LIMIT_EXCEEDED: "bg-yellow-100 text-yellow-700",
};

const formatDate = (date) =>
  new Date(date).toLocaleString();

export default function SubmissionHistory({ questionId }) {
  const [submissions, setSubmissions] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCode, setSelectedCode] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchSubmissions = async () => {
      setLoading(true);
      setError("");

      try {
        const params = { page, limit: 10 };

        if (questionId) {
          params.questionId = questionId;
        }

        const response = await axiosInstance.get(
          "/submission/me",
          { params }
        );

        if (cancelled) return;

        setSubmissions(response.data.data);
        setPagination(response.data.pagination);
      } catch (err) {
        if (cancelled) return;

        setError(
          err.response?.data?.message ||
          "Failed to load submissions."
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchSubmissions();

    return () => {
      cancelled = true;
    };
  }, [questionId, page]);

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          {questionId ? "Question Submissions" : "All Submissions"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Review your previous code submissions and results.
        </p>
      </div>

      {loading && (
        <p className="py-8 text-center text-gray-500">
          Loading submissions...
        </p>
      )}

      {!loading && error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
          <button
            onClick={() => setPage((current) => current)}
            className="ml-2 underline"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && submissions.length === 0 && (
        <div className="rounded-lg border border-gray-200 p-8 text-center">
          <p className="font-medium text-gray-800">
            No submissions yet
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Your submitted solutions will appear here.
          </p>
        </div>
      )}

      {!loading && !error && submissions.length > 0 && (
        <>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  {!questionId && (
                    <th className="px-4 py-3 font-medium">
                      Question
                    </th>
                  )}
                  <th className="px-4 py-3 font-medium">Language</th>
                  <th className="px-4 py-3 font-medium">Verdict</th>
                  <th className="px-4 py-3 font-medium">Test Cases</th>
                  <th className="px-4 py-3 font-medium">Submitted</th>
                  <th className="px-4 py-3 font-medium">Code</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {submissions.map((submission) => (
                  <tr key={submission._id} className="hover:bg-gray-50">
                    {!questionId && (
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {submission.question?.title || "Deleted question"}
                      </td>
                    )}

                    <td className="px-4 py-3 uppercase text-gray-600">
                      {submission.language}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                          verdictStyles[submission.verdict] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {submission.verdict.replaceAll("_", " ")}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {submission.passedTestCases}/
                      {submission.totalTestCases}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-gray-500">
                      {formatDate(submission.createdAt)}
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedCode(submission)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        View Code
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <p className="text-gray-500">
              {pagination.total} total submissions
            </p>

            <div className="flex items-center gap-3">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-md border px-3 py-2 disabled:opacity-40"
              >
                Previous
              </button>

              <span>
                {page} / {pagination.totalPages}
              </span>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-md border px-3 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {selectedCode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedCode(null)}
        >
          <div
            className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">
                  Submitted Code
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedCode.verdict.replaceAll("_", " ")}
                </p>
              </div>

              <button
                onClick={() => setSelectedCode(null)}
                className="rounded-md px-3 py-1 text-gray-500 hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <pre className="max-h-[60vh] overflow-auto rounded-lg bg-gray-950 p-4 text-sm text-gray-100">
              <code>{selectedCode.code}</code>
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
