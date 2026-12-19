import { Code2 } from "lucide-react";

const RegisterSocialButtons = () => {
  return (
    <>
      {/* Social Login Buttons (Coming Soon) */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled
          title="GitHub sign-in will be available later"
          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-3 text-sm font-medium text-[var(--text-muted)]"
        >
          <Code2 size={17} />
          Continue with GitHub
        </button>

        <button
          type="button"
          disabled
          title="Google sign-in will be available later"
          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 py-3 text-sm font-medium text-[var(--text-muted)]"
        >
          <span className="text-base font-bold text-[var(--text-muted)]">
            G
          </span>
          Continue with Google
        </button>
      </div>

      {/* Divider */}
      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-[var(--border-default)]" />
        <span className="absolute bg-[var(--bg-app)] px-4 text-[10px] font-semibold tracking-[0.18em] text-[var(--text-muted)]">
          OR REGISTER WITH EMAIL
        </span>
      </div>
    </>
  );
};

export default RegisterSocialButtons;
