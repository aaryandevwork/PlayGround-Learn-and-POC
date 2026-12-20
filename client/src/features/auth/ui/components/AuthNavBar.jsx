import { Code2, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const AuthNavBar = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-default)] bg-[var(--bg-surface)]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Project Logo & Name */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2">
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
            
            <span className="hidden rounded bg-[var(--bg-muted)] px-2 py-1 text-[9px] font-bold tracking-wider text-[var(--color-primary)] sm:inline-flex">
              STUDENT PORTAL
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="cursor-pointer font-bold text-[var(--color-primary)] transition hover:text-[var(--color-primary-hover)]"
          >
            Sign In
          </button>
          <Link
            to="/guide"
            className="font-semibold transition hover:text-[var(--text-primary)]"
          >
            Documentation
          </Link>
          <p className="cursor-pointer font-semibold transition hover:text-[var(--text-primary)]">
            Student Community
          </p>
        </nav>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--button-primary-text)]">
          <UserRound size={17} />
        </div>
      </div>
    </header>
  );
};

export default AuthNavBar;
