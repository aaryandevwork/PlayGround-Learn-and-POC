const DashboardPanel = ({ title, subtitle, action, children }) => (
  <section className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm">
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="font-semibold text-[var(--text-primary)]">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
    {children}
  </section>
);

export default DashboardPanel;
