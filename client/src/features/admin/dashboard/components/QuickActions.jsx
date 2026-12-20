import {
  ArrowUpRight,
  FileCode2,
  Plus,
  SlidersHorizontal,
  Users,
} from "lucide-react";

const actions = [
  {
    title: "Create New Question",
    description: "Add Python or SQL questions",
    icon: Plus,
    path: "/admin/questions/new",
    primary: true,
  },
  {
    title: "Manage Questions",
    description: "Edit and publish questions",
    icon: SlidersHorizontal,
    path: "/admin/questions",
  },
  {
    title: "View Students",
    description: "Manage student accounts",
    icon: Users,
    path: "/admin/users",
  },
  {
    title: "View Submissions",
    description: "Review student attempts",
    icon: FileCode2,
    path: "/admin/submissions",
  },
];

const QuickActions = ({ onNavigate }) => (
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {actions.map((item) => {
      const Icon = item.icon;

      return (
        <button
          key={item.title}
          type="button"
          onClick={() => onNavigate(item.path)}
          className="flex min-h-24 items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div
            className={`rounded-lg p-3 ${
              item.primary
                ? "bg-indigo-700 text-white"
                : "bg-indigo-100 text-indigo-700"
            }`}
          >
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {item.description}
            </p>
          </div>
          <ArrowUpRight
            size={15}
            className="ml-auto shrink-0 text-[var(--text-muted)]"
          />
        </button>
      );
    })}
  </section>
);

export default QuickActions;
