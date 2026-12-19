import { GraduationCap, ShieldCheck, Zap } from "lucide-react";

const LoginHeader = ({ accountType, onAccountTypeChange }) => {
  return (
    <div>
      {/* Student / Admin toggle */}
      <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-[var(--border-default)] bg-[var(--bg-muted)] p-1">
        <button
          type="button"
          onClick={() => onAccountTypeChange("student")}
          className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
            accountType === "student"
              ? "bg-[var(--bg-surface)] text-[var(--color-primary)] shadow-[var(--shadow-card)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          <GraduationCap size={17} />
          Student
        </button>

        <button
          type="button"
          onClick={() => onAccountTypeChange("admin")}
          className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
            accountType === "admin"
              ? "bg-[var(--bg-surface)] text-[var(--color-primary)] shadow-[var(--shadow-card)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          <ShieldCheck size={17} />
          Admin
        </button>
      </div>

      {/* Live Status */}
      <div className="mb-4 mt-4 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded bg-[var(--bg-muted)] px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-primary)]" />
          Daily Challenge #142 Live
        </span>

        <span className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
          <Zap size={14} className="text-[var(--color-tertiary)]" />
          Python 3.12 • PostgreSQL 16
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        Welcome back, developer
      </h1>

      <p className="mb-7 mt-2 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
        Sign in to track your streaks, solve algorithmic challenges, and execute
        unit tests in your sandboxed container.
      </p>
    </div>
  );
};

export default LoginHeader;
