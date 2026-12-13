import useSqlhook from "../../hooks/useSqlhook";
import useResizablePanel from "../../hooks/useResizablePanel";
import SqlEditorHeader from "../components/SqlEditorHeader";
import SqlQuestionPanel from "../components/SqlQuestionPanel";
import SqlCodeEditorPanel from "../components/SqlCodeEditorPanel";
import SqlSubmissionResult from "../components/SqlSubmissionResult";
import SqlQueryResults from "../components/SqlQueryResults";

/**
 * SQL Question Editor page assembling header, question/schema panel,
 * Monaco SQL editor, submission verdict, and query results table.
 */
const SQLQuestionEditor = () => {
  const {
    questionId,
    question,
    questionsLoading,
    questionsError,
    query,
    rows,
    columns,
    executionError,
    isRunning,
    isSubmitting,
    submissionResult,
    submissionError,
    activeTab,
    setActiveTab,
    schema,
    schemaLoading,
    schemaError,
    handleQueryChange,
    runSQL,
    submitSQL,
  } = useSqlhook();

  const { leftWidth, containerRef, startDragging } = useResizablePanel(40);
  const isEditorDisabled = questionsLoading || !question;

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1600px]">
        <SqlEditorHeader questionId={questionId} />

        <div
          ref={containerRef}
          className="flex flex-col items-stretch lg:flex-row"
          style={{ "--left-panel-width": `${leftWidth}%` }}
        >
          <SqlQuestionPanel
            questionId={questionId}
            question={question}
            questionsLoading={questionsLoading}
            questionsError={questionsError}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            schema={schema}
            schemaLoading={schemaLoading}
            schemaError={schemaError}
          />

          <div
            onMouseDown={startDragging}
            className="group hidden w-1.5 shrink-0 cursor-col-resize items-center justify-center transition-colors lg:flex"
            style={{ background: "var(--border-default)" }}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = "var(--color-primary)";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = "var(--border-default)";
            }}
          >
            <div
              className="h-8 w-0.5 rounded-full"
              style={{ background: "var(--border-strong)" }}
            />
          </div>

          <section className="flex min-w-0 flex-1 flex-col gap-4">
            <SqlCodeEditorPanel
              query={query}
              onQueryChange={handleQueryChange}
              onRun={runSQL}
              onSubmit={submitSQL}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
              isDisabled={isEditorDisabled}
            />

            <SqlSubmissionResult
              submissionResult={submissionResult}
              submissionError={submissionError}
            />

            <SqlQueryResults
              columns={columns}
              rows={rows}
              executionError={executionError}
              isRunning={isRunning}
            />
          </section>
        </div>
      </div>
    </div>
  );
};

export default SQLQuestionEditor;
