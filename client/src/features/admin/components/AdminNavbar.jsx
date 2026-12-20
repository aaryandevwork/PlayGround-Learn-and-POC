import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import {
  Bell,
  ChevronDown,
  Mail,
  Settings2,
  ShieldCheck,
  User,
} from "lucide-react";
import { useSelector } from "react-redux";
import ThemeToggle from "../../../shared/ui/components/ThemeToggle";

const pageTitles = [
  { path: "/admin/dashboard", title: "Dashboard" },
  { path: "/admin/questions", title: "Questions" },
  { path: "/admin/users", title: "Users" },
  { path: "/admin/submissions", title: "Submissions" },
  { path: "/admin/leaderboard", title: "Leaderboard" },
];

const AdminNavbar = () => {
  const location = useLocation();
  const { user } = useSelector((store) => store.auth);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentPage =
    pageTitles.find((item) => location.pathname.startsWith(item.path))?.title ||
    "Dashboard";

  useEffect(() => {
    if (!isProfileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileOpen]);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-[var(--border-default)] bg-[var(--bg-surface)]/85 px-8 backdrop-blur-xl shadow-[var(--shadow-card)]">
      {/* Page Title */}
      <div>
        <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
          {currentPage}
        </h2>

        <p className="text-xs text-[var(--text-muted)]">
          Manage your platform
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button
          type="button"
          aria-label="Settings"
          className="rounded-xl p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <Settings2 size={19} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <Bell size={19} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--bg-surface)]" />
        </button>

        <div
          ref={dropdownRef}
          className="relative border-l border-[var(--border-default)] pl-3"
        >
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
            aria-label="Toggle admin profile menu"
            className="flex cursor-pointer items-center gap-2 rounded-xl px-2 py-1 text-left transition-colors hover:bg-[var(--bg-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--color-primary)]">
              <User size={18} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {user?.name || "Admin"}
              </p>
              <p className="text-xs capitalize text-[var(--text-muted)]">
                {user?.role || "Admin"}
              </p>
            </div>

            <ChevronDown
              size={15}
              className={`hidden text-[var(--text-muted)] transition-transform sm:block ${isProfileOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div
              role="menu"
              aria-label="Admin profile details"
              className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[var(--shadow-dropdown)]"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-default)] px-4 py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--color-primary)]">
                  <User size={20} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                    {user?.name || "Admin"}
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {user?.email || "-"}
                  </p>
                </div>
              </div>

              <div className="space-y-2 p-3">
                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-muted)] px-3 py-2">
                  <span className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                    <User size={14} className="text-[var(--color-primary)]" />
                    Name
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {user?.name || "-"}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-muted)] px-3 py-2">
                  <span className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                    <Mail size={14} className="text-[var(--color-primary)]" />
                    Email
                  </span>
                  <span className="truncate pl-3 text-xs font-medium text-[var(--text-primary)]">
                    {user?.email || "-"}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[var(--bg-muted)] px-3 py-2">
                  <span className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                    <ShieldCheck
                      size={14}
                      className="text-[var(--color-primary)]"
                    />
                    Role
                  </span>
                  <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold uppercase text-[var(--color-primary)]">
                    {user?.role || "admin"}
                  </span>
                </div>

                {(user?._id || user?.id) && (
                  <div className="flex items-center justify-between rounded-lg bg-[var(--bg-muted)] px-3 py-2">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      User ID
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {user._id || user.id}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
