import { Activity, Database, TerminalSquare } from "lucide-react";
import DashboardPanel from "./DashboardPanel";

const services = [
  {
    title: "Python Execution",
    description: "Docker-based code execution",
    icon: TerminalSquare,
  },
  {
    title: "PostgreSQL",
    description: "SQL query execution environment",
    icon: Database,
  },
];

const ExecutionServices = () => (
  <DashboardPanel
    title="Execution Services"
    subtitle="Execution environment overview"
    action={<Activity size={18} className="text-emerald-600" />}
  >
    <div className="space-y-3">
      {services.map((service) => {
        const Icon = service.icon;

        return (
          <div
            key={service.title}
            className="rounded-lg border border-[var(--border-default)] p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Icon size={17} className="text-indigo-600" />
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {service.title}
                </span>
              </div>
              <span className="rounded-full bg-[var(--bg-muted)] px-2 py-1 text-[10px] text-[var(--text-secondary)]">
                Not connected
              </span>
            </div>
            <p className="mt-2 text-[11px] text-[var(--text-secondary)]">
              {service.description}
            </p>
          </div>
        );
      })}
    </div>
  </DashboardPanel>
);

export default ExecutionServices;
