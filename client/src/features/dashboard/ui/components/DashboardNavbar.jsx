import { Link } from "react-router";
import { Bell } from "lucide-react";
import { useAuth } from "../../../auth/hooks/useAuth";
import ThemeToggle from "../../../../shared/ui/components/ThemeToggle";

export default function DashboardNavbar() {
  const { user } = useAuth();

  const displayName = user?.name || "Student";
  const studentDetails =
    [user?.studentId, user?.academicSection].filter(Boolean).join(" • ") ||
    user?.role ||
    "";

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-[var(--bg-surface)] shadow-[var(--shadow-card)] z-40 px-8 flex items-center justify-between gap-4 border-b border-[var(--border-default)]">
      {/* Left: Greeting and Class Tag */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
            Welcome back, {displayName}!
          </span>
          <span className="text-base">👋</span>
        </div>
      </div>
      {/* Right: Notifications and profile */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
        >
          <Bell size={19} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--bg-surface)]"></span>
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3 pl-3 border-l border-[var(--border-default)]">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-[var(--text-primary)] leading-tight">
              {displayName}
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {studentDetails}
            </span>
          </div>
          <Link
            to="/student/profile"
            aria-label="View your profile"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-[var(--button-primary-text)] shadow-xs focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            {displayName.trim().charAt(0).toUpperCase() || "?"}
          </Link>
        </div>
      </div>
    </header>
  );
}
