
import { NavLink } from "react-router";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardList,
  Code2,
} from "lucide-react";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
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
];

const AdminSidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--border-default)] bg-[var(--bg-surface)]">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-[var(--border-default)] px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white shadow-sm">
          <Code2 size={20} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
            PlayGround
          </h1>

          <p className="text-xs text-[var(--text-muted)]">
            Admin Panel
          </p>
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
              end={item.path === "/admin/dashboard"}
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

      {/* Footer */}
      <div className="border-t border-[var(--border-default)] p-4">
        <div className="rounded-xl bg-[var(--bg-muted)] p-3">
          <p className="text-xs font-semibold text-[var(--text-primary)]">
            PlayGround Admin
          </p>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Management Dashboard
          </p>
        </div>
      </div>

    </aside>
  );
};

export default AdminSidebar;
