import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../../features/theme/state/themeSlice";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);
  const nextMode = mode === "dark" ? "light" : "dark";
  const Icon = mode === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      aria-label={`Switch to ${nextMode} theme`}
      aria-pressed={mode === "dark"}
      title={`Switch to ${nextMode} theme`}
      onClick={() => dispatch(toggleTheme())}
      className="rounded-xl p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
    >
      <Icon size={19} aria-hidden="true" />
    </button>
  );
}
