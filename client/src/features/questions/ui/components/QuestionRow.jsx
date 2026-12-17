import {
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Database,
  ArrowUpRight,
} from "lucide-react";

const QuestionRow = ({
  question,
  openQuestion,
  getStatus,
  getDifficultyStyle,
}) => {
  const questionStatus = getStatus(question);
  const StatusIcon = questionStatus.icon;

  return (
    <tr className="transition-colors hover:bg-[var(--bg-hover)]">
      {/* Status */}
      <td className="px-4 py-4 text-center">
        <div
          className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-muted)] ${questionStatus.className}`}
          title={questionStatus.label}
        >
          <StatusIcon size={18} />
        </div>
      </td>

      {/* Problem Details */}
      {/* Problem Details */}
      <td className="max-w-md px-4 py-4">
        <button
          type="button"
          onClick={() => openQuestion(question._id)}
          className="group flex max-w-full items-center gap-2 text-left font-semibold text-[var(--text-primary)] transition hover:text-[var(--color-primary)]"
        >
          {/* Question Number */}
          <span className="shrink-0 rounded bg-[var(--bg-muted)] px-2 py-1 text-[10px] font-semibold tracking-wide text-[var(--text-muted)]">
            Q-{String(question.questionNumber).padStart(4, "0")}
          </span>

          {/* Question Title */}
          <span className="break-words font-semibold">{question.title}</span>

          <ArrowUpRight
            size={15}
            className="shrink-0 opacity-0 transition group-hover:opacity-100"
          />
        </button>

        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--text-muted)]">
          {question.description}
        </p>
      </td>

      {/* Environment */}
      <td className="px-4 py-4">
        <div className="inline-flex items-center gap-2 rounded-md bg-[var(--bg-muted)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)]">
          {question.type === "python" ? (
            <Code2 size={16} className="text-[var(--color-primary)]" />
          ) : (
            <Database size={16} className="text-[var(--color-secondary)]" />
          )}

          <span className="capitalize">
            {question.type === "sql" ? "PostgreSQL" : "Python"}
          </span>
        </div>
      </td>

      {/* Difficulty */}
      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getDifficultyStyle(question.difficulty)}`}
        >
          {question.difficulty || "—"}
        </span>
      </td>

      {/* Action */}
      <td className="px-4 py-4 text-right">
        <button
          type="button"
          onClick={() => openQuestion(question._id)}
          className="inline-flex items-center justify-center gap-1.5 rounded bg-[var(--color-primary)] px-6 py-2.5 text-xs font-semibold text-[var(--button-primary-text)] transition hover:bg-[var(--color-primary-hover)]"
        >
          Solve
          <ArrowUpRight size={14} />
        </button>
      </td>
    </tr>
  );
};

export default QuestionRow;
