
const ProblemTabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Description", "Examples", "Constraints"];

  return (
    <div
      className="flex items-center px-4 shrink-0"
      style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className="px-3 py-2 text-xs font-medium transition-all cursor-pointer"
          style={
            activeTab === tab
              ? {
                  color: "var(--color-primary)",
                  fontWeight: 600,
                  borderBottom: "2px solid var(--color-primary)",
                }
              : {
                  color: "var(--text-secondary)",
                  borderBottom: "2px solid transparent",
                }
          }
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default ProblemTabs;
