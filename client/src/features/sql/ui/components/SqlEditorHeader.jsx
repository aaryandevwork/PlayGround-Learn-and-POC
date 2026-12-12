import { useNavigate } from "react-router";

const navItems = [
  { label: "Features", to: "/student/" },
  { label: "Problems", to: "/student/questions" },
  { label: "Python IDE", to: "/student/python" },
  { label: "SQL IDE", to: "/student/sql/question" },
  { label: "Dashboard", to: "/student/dashboard" },
];

/**
 * Top navigation header for the SQL Question Editor.
 */
const SqlEditorHeader = ({ questionId }) => {
  const navigate = useNavigate();

  return (
    <header className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-3 shadow-[var(--shadow-card)]">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          PlayGround
        </h1>
        <p className="text-xs text-[var(--text-muted)]">
          SQL Practice Environment
        </p>
      </div>

      <nav className="hidden items-center gap-6 md:flex">
        {navItems.map(({ label, to }) => (
          <button
            key={label}
            type="button"
            onClick={() => navigate(to)}
            className="cursor-pointer border-none bg-transparent text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--color-primary)]"
          >
            {label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => {
          if (questionId) {
            navigate(`/student/submissions?questionId=${questionId}`);
          }
        }}
        disabled={!questionId}
        className="cursor-pointer rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        My Submissions
      </button>
    </header>
  );
};

export default SqlEditorHeader;
