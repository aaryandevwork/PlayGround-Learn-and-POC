import { lazy, Suspense } from "react";
import { Code2, LoaderCircle, Play, Send } from "lucide-react";

const Editor = lazy(() =>
  import("@monaco-editor/react").then((module) => ({
    default: module.default,
  })),
);

/**
 * SQL Monaco editor container with toolbar and Run/Submit actions.
 */
const SqlCodeEditorPanel = ({
  query,
  onQueryChange,
  onRun,
  onSubmit,
  isRunning,
  isSubmitting,
  isDisabled,
}) => {
  return (
    <section className="min-w-0 overflow-hidden border border-[var(--border-default)] bg-[var(--bg-code-editor)] shadow-[var(--shadow-card)]">
      {/* Editor Toolbar */}
      <div className="flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border-default)] bg-[var(--bg-code-editor-header)] px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <Code2
            aria-hidden="true"
            className="h-4 w-4 text-[var(--color-secondary)]"
          />
          <span className="text-xs font-semibold text-[var(--text-code-editor)]">
            Query Editor
          </span>
          <span className="rounded bg-[var(--bg-code-editor)] px-2 py-1 font-mono text-[10px] text-[var(--text-code-muted)]">
            PostgreSQL
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning || isDisabled}
            className="flex cursor-pointer items-center gap-1.5 rounded border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-all hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? (
              <LoaderCircle
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin"
              />
            ) : (
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            <span className="text-slate-100">
              {isRunning ? "Running..." : "Run Code"}
            </span>
          </button>

          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting || isDisabled}
            className="flex cursor-pointer items-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all disabled:cursor-not-allowed disabled:opacity-50"
            style={{ background: "var(--color-primary)" }}
            onMouseEnter={(e) => {
              if (!e.currentTarget.disabled) {
                e.currentTarget.style.background = "var(--color-primary-hover)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-primary)";
            }}
          >
            {isSubmitting ? (
              <LoaderCircle
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin"
              />
            ) : (
              <Send aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="bg-[var(--bg-code-editor)]">
        <Suspense
          fallback={
            <div className="flex h-[480px] items-center justify-center text-xs text-[var(--text-code-muted)]">
              Loading SQL editor...
            </div>
          }
        >
          <Editor
            height="480px"
            language="sql"
            theme="vs-dark"
            value={query}
            onChange={onQueryChange}
            options={{
              fontSize: 15,
              fontFamily: "'JetBrains Mono', monospace",
              minimap: { enabled: false },
              padding: { top: 14 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              readOnly: isDisabled,
            }}
          />
        </Suspense>
      </div>

      <div className="flex h-6 shrink-0 items-center justify-between border-t border-[var(--border-default)] bg-[var(--bg-code-editor)] px-3 font-mono text-[10px] text-[var(--text-code-muted)] sm:px-4">
        <span>SQL · PostgreSQL</span>
        <span>
          {isDisabled ? "Loading" : isRunning ? "Executing" : "Ready"}
        </span>
      </div>
    </section>
  );
};

export default SqlCodeEditorPanel;
