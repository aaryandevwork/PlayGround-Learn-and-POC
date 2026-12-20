import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  LayoutGrid,
  Terminal,
  FileCheck,
  Trophy,
  User,
  Code2,
  Database,
  BookOpen,
  LogOut,
  Radio,
} from "lucide-react";
import { useAuth } from "../../../auth/hooks/useAuth";
import { APP_CONFIG } from "../../../../shared/constants/constant";
import { getQuestions } from "../../../questions/api/questions.api";

const getRandomIndex = (length) => Math.floor(Math.random() * length);

export default function DashboardSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [loadingSqlQuestion, setLoadingSqlQuestion] = useState(false);
  const [sqlQuestionError, setSqlQuestionError] = useState("");

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const handleOpenRandomSqlQuestion = async () => {
    setLoadingSqlQuestion(true);
    setSqlQuestionError("");

    try {
      const pageSize = 50;
      const firstPage = await getQuestions({
        type: "sql",
        page: 1,
        limit: pageSize,
      });
      const totalQuestions = Number(firstPage.totalQuestions);

      if (
        !Number.isFinite(totalQuestions) ||
        totalQuestions < 1 ||
        !firstPage.data?.length
      ) {
        throw new Error("No published SQL questions are currently available.");
      }

      const randomQuestionIndex = getRandomIndex(totalQuestions);
      const randomPageNumber = Math.floor(randomQuestionIndex / pageSize) + 1;
      const randomPage =
        randomPageNumber === 1
          ? firstPage
          : await getQuestions({
              type: "sql",
              page: randomPageNumber,
              limit: pageSize,
            });
      const question =
        randomPage.data?.[randomQuestionIndex % pageSize] ??
        firstPage.data[getRandomIndex(firstPage.data.length)];

      if (!question?._id) {
        throw new Error("Could not find a SQL question. Please try again.");
      }

      navigate(
        `/student/codeEditor/sql/question?questionId=${question._id}`,
      );
    } catch (error) {
      setSqlQuestionError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load a SQL question. Please try again.",
      );
    } finally {
      setLoadingSqlQuestion(false);
    }
  };

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutGrid,
      path: "/student/dashboard",
      activePaths: ["/student/dashboard", "/student"],
    },
    {
      label: "Problems",
      icon: Terminal,
      path: "/student/questions",
      activePaths: ["/student/questions"],
    },
    {
      label: "My Submissions",
      icon: FileCheck,
      path: "/student/submissions",
      activePaths: ["/student/submissions"],
    },
    {
      label: "Leaderboard",
      icon: Trophy,
      path: "/student/leaderboard",
      activePaths: ["/student/leaderboard"],
    },
    {
      label: "Profile",
      icon: User,
      path: "/student/profile",
      activePaths: ["/student/profile"],
    },
  ];

  const tracks = [
    {
      label: "Python",
      icon: Code2,
      path: "/student/codeEditor/python",
      count: 210,
      iconColor: "text-[var(--color-primary)]",
    },
    {
      label: "SQL",
      icon: Database,
      path: "/student/codeEditor/sql/question",
      count: 110,
      iconColor: "text-[var(--color-secondary)]",
      onSelect: handleOpenRandomSqlQuestion,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[var(--bg-surface)] shadow-[var(--shadow-card)] z-50 flex flex-col justify-between border-r border-[var(--border-default)]">
      <div className="flex flex-col">
        {/* Brand Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-[var(--border-default)]">
          <Link to="/student/dashboard" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center text-[var(--button-primary-text)] font-bold text-sm shadow-sm">
              <Code2 size={20} />
            </div>
            <div className="flex flex-col">
              <span className="hidden text-base font-bold tracking-tight text-[var(--text-primary)] sm:inline">
                {APP_CONFIG.name_one}
                <span className="text-[var(--color-primary)]">
                  {APP_CONFIG.name_two}
                </span>
              </span>
              <span className="text-[11px] text-[var(--text-secondary)] font-mono mt-0.5">
                {APP_CONFIG.version} : {APP_CONFIG.languages}
              </span>
            </div>
          </Link>
        </div>

        {/* Section Label: Workspace */}
        <div className="px-4 pt-4 pb-2">
          <div className="px-2 font-mono text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            Workspace
          </div>
        </div>

        {/* Nav Links */}
        <nav className="px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.activePaths.includes(location.pathname);

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--bg-muted)] text-[var(--color-primary)] font-semibold shadow-xs"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon
                  size={18}
                  className={
                    isActive
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--text-muted)]"
                  }
                />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Tracks Section */}
          <div className="px-2 pt-4 pb-1 font-mono text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            Tracks
          </div>

          {tracks.map((track) => {
            const Icon = track.icon;
            const isActive = location.pathname.startsWith(track.path);
            const className = `flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              isActive
                ? "bg-[var(--bg-muted)] text-[var(--color-primary)] font-semibold"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            }`;
            const content = (
              <>
                <div className="flex items-center gap-3">
                  <Icon size={18} className={track.iconColor} />
                  <span>
                    {track.onSelect && loadingSqlQuestion
                      ? "Finding question..."
                      : track.label}
                  </span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[11px] font-mono font-medium text-[var(--text-secondary)]">
                  {track.onSelect && loadingSqlQuestion ? "…" : track.count}
                </span>
              </>
            );

            return (
              track.onSelect ? (
                <button
                  key={track.label}
                  type="button"
                  onClick={track.onSelect}
                  disabled={loadingSqlQuestion}
                  aria-busy={loadingSqlQuestion}
                  className={`${className} w-full disabled:cursor-wait disabled:opacity-70`}
                >
                  {content}
                </button>
              ) : (
                <Link
                  key={track.label}
                  to={track.path}
                  className={className}
                >
                  {content}
                </Link>
              )
            );
          })}
          {sqlQuestionError && (
            <p
              role="alert"
              className="px-3 py-2 text-xs text-[var(--color-danger)]"
            >
              {sqlQuestionError}
            </p>
          )}
        </nav>
      </div>

      {/* Footer Resources & Logout */}
      <div className="p-3 flex flex-col gap-1 border-t border-[var(--border-default)]">
        <div className="px-2 py-1 font-mono text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
          Resources
        </div>

        <Link
          to="/student/questions"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
        >
          <BookOpen size={18} className="text-[var(--text-muted)]" />
          <span>Course Labs</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[var(--color-danger)] hover:bg-[var(--bg-danger-subtle)] transition-colors w-full text-left"
        >
          <LogOut size={18} className="text-[var(--color-danger)]" />
          <span>Sign Out</span>
        </button>

        {/* Sandbox Node Status indicator */}
        <div className="mt-2 p-2.5 rounded-xl bg-[var(--bg-muted)] flex items-center justify-between border border-[var(--border-default)]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]"></span>
            </span>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              Sandbox Node 4
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-[var(--color-success)]">
            Online
          </span>
        </div>
      </div>
    </aside>
  );
}
