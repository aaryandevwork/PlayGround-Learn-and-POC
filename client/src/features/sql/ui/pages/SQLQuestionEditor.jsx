import useSqlhook from "../../hooks/useSqlhook";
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

  const isEditorDisabled = questionsLoading || !question;

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1600px]">
        <SqlEditorHeader questionId={questionId} />

        <div className="grid grid-cols-1 items-start lg:grid-cols-[40%_minmax(0,1fr)]">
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

          <section className="flex min-w-0 flex-col gap-4">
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
