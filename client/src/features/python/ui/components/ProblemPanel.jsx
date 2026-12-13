
import ProblemHeader from "./ProblemHeader";
import ProblemTabs from "./ProblemTabs";
import ProblemContent from "./ProblemContent";

const ProblemPanel = ({
  questionId,
  question,
  loading,
  error,
  activeTab,
  setActiveTab,
  setInput,
  leftWidth,
}) => {
  return (
    <section
      style={{
        width: `${leftWidth}%`,
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border-default)",
      }}
      className="min-w-[320px] max-w-[65%] flex flex-col h-full z-10 overflow-hidden"
    >
      <ProblemHeader
        questionId={questionId}
        question={question}
        loading={loading}
        error={error}
      />

      <ProblemTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <ProblemContent
        question={question}
        loading={loading}
        error={error}
        activeTab={activeTab}
        setInput={setInput}
      />
    </section>
  );
};

export default ProblemPanel;
