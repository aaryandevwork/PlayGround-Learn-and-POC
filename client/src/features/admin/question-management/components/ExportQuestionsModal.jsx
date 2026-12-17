import { useState } from "react";
import { X, Download, FileJson, CheckCircle2, AlertCircle } from "lucide-react";
import { exportQuestions } from "../services/questionApi";

const ExportQuestionsModal = ({ isOpen, onClose }) => {
  const [exportType, setExportType] = useState("all");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    setResponse(null);
    setLoading(true);

    try {
      const response = await exportQuestions(exportType);

      const blob = new Blob([response.data], {
        type: "application/json",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `playground-questions-${exportType}.json`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      setResponse({
        type: "success",
        message: "Questions exported and downloaded successfully!",
      });
    } catch (error) {
      console.error("Export questions error:", error);

      setResponse({
        type: "error",
        message: "Failed to export questions. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setResponse(null);
    setExportType("all");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-default)] px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Export Questions
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Download questions in JSON format.
            </p>
          </div>

          <button
            onClick={handleClose}
            className="rounded-md p-2 text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Select what you want to export
          </p>

          {["all", "python", "sql"].map((option) => {
            const options = {
              all: {
                title: "All Questions",
                description: "Export all questions available in the database.",
              },
              python: {
                title: "Python Questions",
                description: "Export only Python coding questions.",
              },
              sql: {
                title: "SQL Questions",
                description: "Export only SQL questions.",
              },
            };

            return (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition ${
                  exportType === option
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
                    : "border-[var(--border-default)] hover:bg-[var(--bg-muted)]"
                }`}
              >
                <input
                  type="radio"
                  name="exportType"
                  value={option}
                  checked={exportType === option}
                  onChange={(e) => {
                    setExportType(e.target.value);
                    setResponse(null);
                  }}
                  className="mt-1 accent-[var(--color-primary)]"
                />

                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {options[option].title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {options[option].description}
                  </p>
                </div>
              </label>
            );
          })}

          <div className="flex items-center gap-3 rounded-md bg-[var(--bg-muted)] p-3">
            <FileJson size={28} className="text-[var(--color-primary)]" />
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                JSON Format
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Questions will be downloaded as a .json file.
              </p>
            </div>
          </div>

          {/* Response */}
          {response && (
            <div
              className={`flex items-start gap-3 rounded-md border p-3 ${
                response.type === "success"
                  ? "border-green-500/30 bg-green-500/10 text-green-600"
                  : "border-red-500/30 bg-red-500/10 text-red-500"
              }`}
            >
              {response.type === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <p className="text-sm">{response.message}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-[var(--border-default)] px-5 py-4">
          <button
            onClick={handleClose}
            className="rounded-md border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)]"
          >
            Cancel
          </button>

          <button
            onClick={handleExport}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            <Download size={16} />
            {loading ? "Exporting..." : "Export JSON"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportQuestionsModal;
