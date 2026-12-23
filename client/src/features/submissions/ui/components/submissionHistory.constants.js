export const verdictStyles = {
  ACCEPTED: "bg-[var(--bg-success-subtle)] text-[var(--color-success)]",
  WRONG_ANSWER: "bg-[var(--bg-danger-subtle)] text-[var(--color-danger)]",
  RUNTIME_ERROR: "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  TIME_LIMIT_EXCEEDED:
    "bg-[var(--bg-warning-subtle)] text-[var(--color-warning)]",
  OUTPUT_LIMIT_EXCEEDED:
    "bg-[var(--bg-info-subtle)] text-[var(--color-secondary)]",
};

export const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", {
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

export const languageOptions = [
  { value: "sql", label: "PostgreSQL 16.2" },
  { value: "python", label: "Python 3.12" },
];

export const verdictOptions = [
  { value: "ACCEPTED", label: "Accepted (AC)" },
  { value: "WRONG_ANSWER", label: "Wrong Answer (WA)" },
  { value: "RUNTIME_ERROR", label: "Runtime Error (RE)" },
  { value: "TIME_LIMIT_EXCEEDED", label: "Time Limit (TLE)" },
  { value: "OUTPUT_LIMIT_EXCEEDED", label: "Output Limit (OLE)" },
];
