import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { UserRound, ArrowLeft, Code2 } from "lucide-react";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const SqlEditorHeader = ({ questionId }) => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const currentDate = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());

  const navItems = [
    { label: "Dashboard", to: "/student/dashboard" },
    { label: "Problems", to: "/student/questions", active: true },
    {
      label: "Submissions",
      to: questionId
        ? `/student/submissions?questionId=${questionId}`
        : "/student/submissions",
    },
  ];

  return (
    <header className="z-30 flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b border-[var(--border-default)] bg-[var(--bg-surface)] px-3 shadow-[var(--shadow-card)] sm:px-5">
      {/* Logo */}
      {/* Logo + Back to Problems */}
      <div className="flex shrink-0 items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-primary)] text-sm font-bold text-[var(--button-primary-text)]">
            <Code2 size={20} />
          </div>

          <span className="hidden text-base font-bold tracking-tight text-[var(--text-primary)] sm:inline">
            {APP_CONFIG.name_one}
            <span className="text-[var(--color-primary)]">
              {APP_CONFIG.name_two}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex cursor-pointer items-center gap-1.5 rounded-md  px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border border-[var(--border-default)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={14} />
          Back to problems
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex items-center gap-0.5">
        {navItems.map(({ label, to, active }) => (
          <button
            key={label}
            type="button"
            onClick={() => navigate(to)}
            aria-current={active ? "page" : undefined}
            className={`cursor-pointer rounded px-1.5 py-1.5 text-[10px] font-medium transition-colors sm:px-3 sm:text-xs ${
              active
                ? "bg-[var(--bg-muted)] font-semibold text-[var(--color-primary)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Date and Student Profile */}
      <div className="flex shrink-0 items-center gap-6">
        <span className="hidden text-xs font-medium text-[var(--text-secondary)] sm:block">
          {currentDate}
        </span>

        <div className="flex items-center gap-2 rounded-md border-2 border-[var(--border-default)] bg-[var(--bg-surface)] py-1 pl-2 pr-1.5">
          <span className="max-w-24 truncate text-xs font-semibold text-[var(--text-primary)] sm:max-w-32">
            {user?.name || "Student"}
          </span>

          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--color-primary)] text-[var(--button-primary-text)]">
            <UserRound size={18} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default SqlEditorHeader;
