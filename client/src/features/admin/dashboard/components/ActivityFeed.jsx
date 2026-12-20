import { Activity, MoreHorizontal } from "lucide-react";
import DashboardPanel from "./DashboardPanel";

const ActivityFeed = () => (
  <DashboardPanel
    title="Platform Activity"
    subtitle="Recent administrative activities"
    action={<MoreHorizontal size={18} />}
  >
    <div className="flex min-h-28 flex-col items-center justify-center rounded-lg bg-[var(--bg-muted)] p-5 text-center">
      <Activity size={22} className="text-indigo-600" />
      <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
        No recent activity
      </p>
      <p className="mt-1 text-xs text-[var(--text-secondary)]">
        Platform activities will appear here when available.
      </p>
    </div>
  </DashboardPanel>
);

export default ActivityFeed;
