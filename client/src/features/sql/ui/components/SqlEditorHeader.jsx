import { useNavigate } from "react-router";

const SqlEditorHeader = ({ questionId }) => {
  const navigate = useNavigate();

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
      <div className="flex shrink-0 items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-primary)] text-sm font-bold text-[var(--button-primary-text)]">
          PG
        </div>
        <span className="hidden text-base font-bold tracking-tight text-[var(--text-primary)] sm:inline">
          Play<span className="text-[var(--color-primary)]">Ground</span>
        </span>
      </div>

      <nav aria-label="Main navigation" className="flex items-center gap-0.5">
        {navItems.map(({ label, to, active }) => (
          <button
            key={label}
            type="button"
            onClick={() => navigate(to)}
            aria-current={active ? "page" : undefined}
            className={`cursor-pointer rounded-md px-1.5 py-1.5 text-[10px] font-medium transition-colors sm:px-3 sm:text-xs ${
              active
                ? "bg-[var(--bg-muted)] font-semibold text-[var(--color-primary)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default SqlEditorHeader;
