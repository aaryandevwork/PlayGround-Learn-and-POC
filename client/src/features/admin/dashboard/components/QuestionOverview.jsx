import { BookOpen } from "lucide-react";
import DashboardPanel from "./DashboardPanel";

const QuestionOverview = ({ data }) => {
  const difficulty = [
    { name: "Easy", count: data?.easy ?? 0, color: "bg-emerald-400" },
    { name: "Medium", count: data?.medium ?? 0, color: "bg-indigo-500" },
    { name: "Hard", count: data?.hard ?? 0, color: "bg-violet-400" },
  ];

  const totalQuestions = difficulty.reduce(
    (total, item) => total + item.count,
    0,
  );

  return (
    <DashboardPanel
      title="Question Overview"
      subtitle="Question distribution by difficulty"
      action={<BookOpen size={18} className="text-indigo-600" />}
    >
      <div className="rounded-lg bg-[var(--bg-muted)] p-4">
        <p className="text-xs text-[var(--text-secondary)]">Total Questions</p>
        <h2 className="mt-1 text-3xl font-bold text-[var(--text-primary)]">
          {totalQuestions}
        </h2>
      </div>

      <div className="mt-5 space-y-4">
        {difficulty.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
              <span className="text-sm text-[var(--text-secondary)]">
                {item.name}
              </span>
            </div>
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {item.count}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-default)] pt-4">
        <div>
          <p className="text-xs text-[var(--text-secondary)]">Published</p>
          <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
            {data?.published ?? 0}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-secondary)]">Drafts</p>
          <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
            {data?.drafts ?? 0}
          </p>
        </div>
      </div>
    </DashboardPanel>
  );
};

export default QuestionOverview;
