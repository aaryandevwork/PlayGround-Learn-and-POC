import { GraduationCap, LockKeyhole, ShieldCheck } from "lucide-react";

const RegisterHeader = () => {
  return (
    <>
      {/* Platform Badge */}
      <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-muted)] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-primary)] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-secondary)]" />
        </span>
        🎓 Student coding &amp; assessment platform
      </div>

      {/* Heading */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Create your account
        </h1>
        <p className="max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
          Join your learning workspace to practice programming, solve SQL
          challenges, run test cases, and track your progress.
        </p>
      </div>

      {/* Account Type Selector */}
      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-muted)] p-1">
        <div className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--bg-surface)] px-3 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-[var(--shadow-card)]">
          <GraduationCap size={17} />
          Student Account
          <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[var(--color-primary)]">
            Student
          </span>
        </div>

        <div
          title="Admin accounts are created by an authorized administrator."
          className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)]"
        >
          <ShieldCheck size={16} />
          Admin Account
          <LockKeyhole size={13} />
        </div>
      </div>
    </>
  );
};

export default RegisterHeader;
