import {
  ArrowDownToLine,
  Bell,
  CalendarDays,
  Plus,
  Search,
  Settings2,
  Users,
} from "lucide-react";
import { APP_CONFIG } from "../../../../shared/constants/constant";

const DashboardHeader = ({ today, onNavigate }) => {
  const appName = APP_CONFIG.name_one.concat(APP_CONFIG.name_two).toUpperCase();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            placeholder="Search questions, students, submissions..."
            className="h-10 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] pl-10 pr-4 text-xs text-[var(--text-primary)] outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Settings"
            className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-2"
          >
            <Settings2 size={18} />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-2"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-600" />
          </button>
          <button
            type="button"
            aria-label="Users"
            className="rounded-lg bg-indigo-700 p-2 text-white"
          >
            <Users size={18} />
          </button>
        </div>
      </div>

      <section className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              Welcome back, Admin!
            </h1>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-semibold text-indigo-700">
              ● {appName} ADMIN
            </span>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Here's an overview of your coding practice platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs">
            <CalendarDays size={16} className="text-indigo-600" />
            {today}
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-10 items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-3 text-xs font-semibold"
          >
            <ArrowDownToLine size={15} />
            Export
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/admin/questions/new")}
            className="flex h-10 items-center gap-2 rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white hover:bg-indigo-800"
          >
            <Plus size={16} />
            Create Question
          </button>
        </div>
      </section>
    </>
  );
};

export default DashboardHeader;
