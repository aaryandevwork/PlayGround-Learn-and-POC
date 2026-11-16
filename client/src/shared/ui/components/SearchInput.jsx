
import { Search, X } from "lucide-react";

const SearchInput = ({
  placeholder = "Search...",
  value,
  onChange,
  onClear,
  className = "",
  fullWidth = true,
  ...props
}) => {
  return (
    <div className={`relative ${fullWidth ? "w-full" : ""}`}>
      <Search
        size={18}
        aria-hidden="true"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
      />

      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={props["aria-label"] || placeholder}
        className={`
          min-h-11 w-full
          rounded-var(--radius-md)
          border border-[var(--input-border)]
          bg-[var(--input-bg)]
          py-2.5 pl-10 pr-10
          text-sm text-[var(--text-primary)]
          placeholder:text-[var(--text-muted)]
          outline-none transition-all duration-200
          focus:border-[var(--color-primary)]
          focus:ring-2 focus:ring-[var(--focus-ring)]
          ${className}
        `}
        {...props}
      />

      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
