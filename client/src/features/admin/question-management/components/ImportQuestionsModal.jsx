import { useRef, useState } from "react";
import {
  X,
  Upload,
  FileJson,
  Clipboard,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { importQuestions } from "../services/questionApi";

const ImportQuestionsModal = ({ isOpen, onClose, onImportSuccess }) => {
  const [activeTab, setActiveTab] = useState("file");
  const [jsonText, setJsonText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    setSelectedFile(file || null);
    setResponse(null);
  };

  const handleImport = async () => {
    setResponse(null);

    try {
      let parsedData;

      if (activeTab === "file") {
        if (!selectedFile) {
          setResponse({
            type: "error",
            message: "Please select a JSON file.",
          });
          return;
        }

        const fileContent = await selectedFile.text();
        parsedData = JSON.parse(fileContent);
      } else {
        if (!jsonText.trim()) {
          setResponse({
            type: "error",
            message: "Please paste JSON data first.",
          });
          return;
        }

        parsedData = JSON.parse(jsonText);
      }

      // Support both raw array and exported JSON format
      const questions = Array.isArray(parsedData)
        ? parsedData
        : parsedData?.data?.questions || parsedData?.questions;

      if (!Array.isArray(questions) || questions.length === 0) {
        setResponse({
          type: "error",
          message: "Invalid JSON. Expected a non-empty questions array.",
        });
        return;
      }

      setLoading(true);

      const result = await importQuestions(questions);

      const summary = result.summary;

      let responseType = "error";

      if (summary?.imported > 0) {
        if (summary.failed > 0 || summary.duplicates > 0) {
          responseType = "warning";
        } else {
          responseType = "success";
        }
      }

      setResponse({
        type: responseType,
        message: result.message || "Import completed.",
        summary: result.summary,
        data: result.data,
      });

      if (result.summary?.imported > 0) {
        await onImportSuccess?.();
      }
    } catch (error) {
      console.error("Import questions error:", error);

      setResponse({
        type: "error",
        message:
          error instanceof SyntaxError
            ? "Invalid JSON format. Please check your data."
            : error.response?.data?.message ||
              error.message ||
              "Failed to import questions.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setActiveTab("file");
    setJsonText("");
    setSelectedFile(null);
    setResponse(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-default)] px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Import Questions
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Import questions using a JSON file or pasted data.
            </p>
          </div>

          <button
            onClick={handleClose}
            className="rounded-md p-2 text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[var(--border-default)] px-5 py-3">
          <button
            onClick={() => {
              setActiveTab("file");
              setResponse(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
              activeTab === "file"
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Upload size={16} />
            Upload File
          </button>

          <button
            onClick={() => {
              setActiveTab("paste");
              setResponse(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
              activeTab === "paste"
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Clipboard size={16} />
            Paste JSON
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
          {activeTab === "file" ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed border-[var(--border-default)] bg-[var(--bg-muted)]/40 p-6 text-center transition hover:border-[var(--color-primary)]"
              >
                <FileJson size={42} className="text-[var(--color-primary)]" />

                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {selectedFile ? selectedFile.name : "Choose a JSON file"}
                  </p>

                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Click to browse files (.json only)
                  </p>
                </div>

                {selectedFile && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </span>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--text-primary)]">
                JSON Data
              </label>

              <textarea
                value={jsonText}
                onChange={(e) => {
                  setJsonText(e.target.value);
                  setResponse(null);
                }}
                placeholder={`Paste your questions JSON here...

[
  {
    "title": "Example Question",
    "type": "python",
    "difficulty": "easy"
  }
]`}
                spellCheck={false}
                className="min-h-64 w-full resize-y rounded-md border border-[var(--border-default)] bg-[var(--bg-muted)]/40 p-4 font-mono text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--color-primary)]"
              />
            </div>
          )}

          {/* Response */}

          {response && (
            <div
              className={`space-y-3 rounded-md border p-4 ${
                response.type === "success"
                  ? "border-green-500/30 bg-green-500/5"
                  : response.type === "warning"
                    ? "border-yellow-500/30 bg-yellow-500/5"
                    : "border-red-500/30 bg-red-500/5"
              }`}
            >
              <div className="flex items-center gap-2">
                {response.type === "success" ? (
                  <CheckCircle2 size={18} className="text-green-600" />
                ) : (
                  <AlertCircle
                    size={18}
                    className={
                      response.type === "warning"
                        ? "text-yellow-600"
                        : "text-red-500"
                    }
                  />
                )}

                <p
                  className={`text-sm font-semibold ${
                    response.type === "success"
                      ? "text-green-600"
                      : response.type === "warning"
                        ? "text-yellow-600"
                        : "text-red-500"
                  }`}
                >
                  {response.summary
                    ? response.type === "success"
                      ? "All questions imported successfully!"
                      : response.type === "warning"
                        ? "Import completed with some issues."
                        : "No questions were imported."
                    : response.message}
                </p>
              </div>

              {response.summary && (
                <>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      {
                        label: "Total",
                        value: response.summary.total,
                        color: "text-[var(--text-primary)]",
                      },
                      {
                        label: "Imported",
                        value: response.summary.imported,
                        color: "text-green-600",
                      },
                      {
                        label: "Failed",
                        value: response.summary.failed,
                        color: "text-red-500",
                      },
                      {
                        label: "Duplicates",
                        value: response.summary.duplicates,
                        color: "text-yellow-600",
                      },
                    ].map(({ label, value, color }) => (
                      <div
                        key={label}
                        className="rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] p-3"
                      >
                        <p className="text-xs text-[var(--text-muted)]">
                          {label}
                        </p>
                        <p className={`mt-1 text-lg font-semibold ${color}`}>
                          {value ?? 0}
                        </p>
                      </div>
                    ))}
                  </div>

                  {response.data?.failed?.length > 0 && (
                    <details className="text-sm text-[var(--text-primary)]">
                      <summary className="cursor-pointer font-medium">
                        View failed questions
                      </summary>

                      <div className="mt-2 space-y-2">
                        {response.data.failed.map((item, index) => (
                          <div
                            key={index}
                            className="rounded-md bg-red-500/5 p-3"
                          >
                            <p className="font-medium">
                              {item.title || `Question ${item.index + 1}`}
                            </p>

                            {item.errors?.map((error, i) => (
                              <p key={i} className="mt-1 text-xs text-red-500">
                                {error.message || JSON.stringify(error)}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    </details>
                  )}

                  {response.data?.duplicates?.length > 0 && (
                    <details className="text-sm text-[var(--text-primary)]">
                      <summary className="cursor-pointer font-medium">
                        View duplicate questions
                      </summary>

                      <div className="mt-2 space-y-2">
                        {response.data.duplicates.map((item, index) => (
                          <div
                            key={index}
                            className="rounded-md bg-yellow-500/5 p-3"
                          >
                            <p className="font-medium">{item.title}</p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {item.type} — {item.reason}
                            </p>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 justify-end gap-2 border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-4">
          <button
            onClick={handleClose}
            className="rounded-md border border-[var(--border-default)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)]"
          >
            Cancel
          </button>

          <button
            onClick={handleImport}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Insert Questions
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportQuestionsModal;
