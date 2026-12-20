import {
  BookOpen,
  ClipboardCheck,
  Database,
  GraduationCap,
  TerminalSquare,
} from "lucide-react";

const getStats = (data) => [
  {
    title: "TOTAL STUDENTS",
    value: data?.totalStudents ?? 0,
    description: "Registered students",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "QUESTION BANK",
    value: data?.totalQuestions ?? 0,
    description: "Total questions",
    icon: BookOpen,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "PYTHON QUESTIONS",
    value: data?.pythonQuestions ?? 0,
    description: "Python problems",
    icon: TerminalSquare,
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    title: "SQL QUESTIONS",
    value: data?.sqlQuestions ?? 0,
    description: "SQL problems",
    icon: Database,
    color: "bg-sky-100 text-sky-700",
  },
  {
    title: "SUBMISSIONS",
    value: data?.totalSubmissions ?? 0,
    description: "Total attempts",
    icon: ClipboardCheck,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const StatCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)]">
          {item.title}
        </p>
        <div className={`rounded-lg p-2 ${item.color}`}>
          <Icon size={18} />
        </div>
      </div>
      <h2 className="mt-4 text-3xl font-bold text-[var(--text-primary)]">
        {item.value}
      </h2>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        {item.description}
      </p>
    </div>
  );
};

const DashboardStats = ({ data, loading, error }) => (
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
    {loading ? (
      <p>Loading statistics...</p>
    ) : error ? (
      <p className="text-red-500">{error}</p>
    ) : (
      getStats(data).map((item) => <StatCard key={item.title} item={item} />)
    )}
  </section>
);

export default DashboardStats;
