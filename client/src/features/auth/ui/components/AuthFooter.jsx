import { APP_CONFIG } from "../../../../shared/constants/constant";
import { Link } from "react-router";

const AuthFooter = () => {
  return (
    <footer className="w-full border-t border-[var(--border-default)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:px-6 sm:text-sm lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span>
            <strong className="text-[var(--color-primary)]">
              {APP_CONFIG.name_one}{APP_CONFIG.name_two}
            </strong>{" "}
            © 2026 · {APP_CONFIG.description}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            to="/guide"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Help Center
          </Link>

          <a
            href="#"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Privacy &amp; Terms
          </a>

          <span className="rounded bg-[var(--bg-muted)] px-2 py-1 text-[11px] text-[var(--text-secondary)]">
            {APP_CONFIG.version}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default AuthFooter;
