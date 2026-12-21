import { Terminal } from "lucide-react";
import { APP_CONFIG } from "../../constants/constant";

export default function PageLoader({ message = "Loading..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--bg-app)] px-4 text-[var(--text-primary)]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[var(--color-primary)]/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center gap-5">
        {/* Brand mark with subtle ring */}
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-2xl bg-[var(--color-primary)]/15"
            style={{ animationDuration: "2s" }}
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--button-primary-text)] shadow-lg shadow-[var(--color-primary)]/25">
            <Terminal size={26} strokeWidth={2.2} />
          </div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-tight">
            <span>{APP_CONFIG.name_one}</span>
            <span className="text-[var(--color-primary)]">
              {APP_CONFIG.name_two}
            </span>
          </h1>
          <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
            {message}
          </p>
        </div>

        {/* Minimal loading bar */}
        <div className="h-1 w-40 overflow-hidden rounded-full bg-[var(--bg-muted)]">
          <div
            aria-hidden="true"
            className="h-full w-1/2 animate-[page-loader-bar_1.2s_ease-in-out_infinite] rounded-full bg-[var(--color-primary)]"
          />
        </div>
      </div>

      <style>{`
        @keyframes page-loader-bar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(60%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
