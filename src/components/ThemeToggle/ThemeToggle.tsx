import { cx } from "../../cx";
import "./ThemeToggle.css";

export interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

/** Round matte button that toggles between sun and moon. Pair with useDarkMode. */
export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className={cx("rui-theme-toggle", className)}
      onClick={onToggle}
      aria-label="Toggle theme"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
