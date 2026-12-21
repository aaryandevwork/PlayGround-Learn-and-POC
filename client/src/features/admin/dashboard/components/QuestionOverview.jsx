import { BookOpen } from "lucide-react";
import DashboardPanel from "./DashboardPanel";
import Skeleton from "../../../../shared/ui/components/Skeleton";

const QuestionOverview = ({ data, loading = false }) => {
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
      {loading ? (
        <div aria-busy="true" aria-label="Loading question overview">
          <div className="rounded-lg bg-[var(--bg-muted)] p-4">
            <Skeleton className="h-3 w-24 bg-[var(--bg-surface)]" />
            <Skeleton className="mt-2 h-9 w-16 bg-[var(--bg-surface)]" />
          </div>

          <div className="mt-5 space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-2.5 w-2.5 rounded-full" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-4 w-8" />
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-default)] pt-4">
            <div>
              <Skeleton className="h-3 w-16" />
              <Skeleton className="mt-2 h-7 w-10" />
            </div>
            <div>
              <Skeleton className="h-3 w-14" />
              <Skeleton className="mt-2 h-7 w-10" />
            </div>
          </div>
        </div>
      ) : (
        <>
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
        </>
      )}
    </DashboardPanel>
  );
};

export default QuestionOverview;
