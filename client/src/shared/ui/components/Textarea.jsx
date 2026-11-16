
import { useId } from "react";

const Textarea = ({
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  error,
  helperText,
  maxLength,
  resize = "vertical",
  fullWidth = true,
  className = "",
  id,
  disabled = false,
  ...props
}) => {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const errorId = `${textareaId}-error`;
  const helperId = `${textareaId}-helper`;

  return (
    <div className={`${fullWidth ? "w-full" : ""} space-y-1.5`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={
          error ? errorId : helperText ? helperId : undefined
        }
        className={`
          w-full
          rounded-var(--radius-md)
          border bg-[var(--input-bg)]
          px-3 py-2.5
          text-sm leading-6 text-[var(--text-primary)]
          placeholder:text-[var(--text-muted)]
          outline-none transition-all duration-200
          focus:border-[var(--color-primary)]
          focus:ring-2 focus:ring-[var(--focus-ring)]
          disabled:cursor-not-allowed disabled:opacity-50
          ${
            resize === "none"
              ? "resize-none"
              : resize === "both"
                ? "resize"
                : "resize-y"
          }
          ${
            error
              ? "border-[var(--color-danger)] focus:border-[var(--color-danger)] focus:ring-red-200"
              : "border-[var(--input-border)]"
          }
          ${className}
        `}
        {...props}
      />

      <div className="flex items-start justify-between gap-2">
        <div>
          {error && (
            <p id={errorId} role="alert" className="text-xs text-[var(--color-danger)]">
              {error}
            </p>
          )}

          {!error && helperText && (
            <p id={helperId} className="text-xs text-[var(--text-muted)]">
              {helperText}
            </p>
          )}
        </div>

        {maxLength && (
          <span className="shrink-0 text-xs text-[var(--text-muted)]">
            {value?.length || 0}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
};

export default Textarea;
