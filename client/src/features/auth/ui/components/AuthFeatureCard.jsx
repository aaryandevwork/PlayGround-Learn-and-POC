const AuthFeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-shadow hover:shadow-md">
      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded bg-[var(--bg-muted)] text-[var(--color-primary)]">
        <Icon size={18} />
      </div>

      <div className="text-base font-semibold text-[var(--text-primary)]">
        {title}
      </div>

      <p className="mt-1 text-sm leading-5 text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
};

export default AuthFeatureCard;
