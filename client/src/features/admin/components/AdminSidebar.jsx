import { NavLink, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardList,
  Code2,
  LogOut,
  Trophy,
} from "lucide-react";

import { logoutUser } from "../../auth/state/authSlice";
import { APP_CONFIG } from "../../../shared/constants/constant";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/admin/",
    icon: LayoutDashboard,
  },
  {
    label: "Questions",
    path: "/admin/questions",
    icon: BookOpen,
  },
  {
    label: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    label: "Submissions",
    path: "/admin/submissions",
    icon: ClipboardList,
  },
  {
    label: "Leaderboard",
    path: "/admin/leaderboard",
    icon: Trophy,
  },
];

const AdminSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--border-default)] bg-[var(--bg-surface)]">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-[var(--border-default)] px-6">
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
          <p className="text-xs text-[var(--text-muted)]">Admin Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Main Menu
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin/"}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--bg-muted)] text-[var(--color-primary)] shadow-sm"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-[var(--color-primary)] text-white"
                        : "bg-[var(--bg-muted)] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon size={18} />
                  </span>

                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer & Logout */}
      <div className="border-t border-[var(--border-default)] p-4 space-y-3">
        {/* Admin Footer Card */}
        <div className="rounded-xl bg-[var(--bg-muted)] p-3">
          <p className="text-xs font-semibold text-[var(--text-primary)]">
            PlayGround Admin
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Management Dashboard
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[var(--color-danger)] transition-colors hover:bg-[var(--bg-hover)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-muted)] transition-colors group-hover:bg-[var(--color-danger)] group-hover:text-white">
            <LogOut size={18} />
          </span>

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
