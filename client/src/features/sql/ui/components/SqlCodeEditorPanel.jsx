import Editor from "@monaco-editor/react";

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
    <div className="overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--bg-code-editor)] shadow-[var(--shadow-card)]">
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] bg-[var(--bg-code-editor-header)] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-[var(--color-secondary)]">▤</span>
          <span className="text-sm font-semibold text-[var(--text-code-editor)]">
            PostgreSQL
          </span>
          <span className="rounded bg-[var(--bg-code-editor)] px-2 py-1 text-xs text-[var(--text-code-muted)]">
            SQL
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={isRunning || isDisabled}
            className="cursor-pointer rounded-lg bg-[var(--color-tertiary)] px-4 py-2 text-sm font-semibold text-[var(--button-primary-text)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRunning ? "Running..." : "▶ Run"}
          </button>

          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting || isDisabled}
            className="cursor-pointer rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="py-2">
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
            padding: { top: 15 },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            readOnly: isDisabled,
          }}
        />
      </div>
    </div>
  );
};

export default SqlCodeEditorPanel;
