export default function Skeleton({ className = "" }) {
  const hasBg = /(?:^|\s)bg-/.test(className);

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md ${hasBg ? "" : "bg-[var(--bg-muted)]"} ${className}`}
    />
  );
}
