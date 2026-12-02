
import { useLocation } from "react-router";
import { Bell, Search, Settings2, User } from "lucide-react";
import { useSelector } from "react-redux";

const pageTitles = [
  { path: "/admin/dashboard", title: "Dashboard" },
  { path: "/admin/questions", title: "Questions" },
  { path: "/admin/users", title: "Users" },
  { path: "/admin/submissions", title: "Submissions" },
];

const AdminNavbar = () => {
  const location = useLocation();
  const { user } = useSelector(store => store.auth);

  const currentPage =
    pageTitles.find((item) =>
      location.pathname.startsWith(item.path)
    )?.title || "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-default)] bg-(--bg-hover) px-4 sm:px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-lg font-semibold">
          {currentPage}
        </h2>

        <p className="text-xs text-[var(--text-muted)]">
          Manage your platform
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">

        <button className="hidden rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] sm:block">
          <Search size={19} />
        </button>

        <button className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]">
          <Settings2 size={19} />
        </button>

        <button className="relative rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l border-[var(--border-default)] pl-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--color-primary)]">
            <User size={18} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-[var(--text-muted)]">
              Admin
            </p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default AdminNavbar;
