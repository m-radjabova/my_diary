import { FiMoon, FiSun } from "react-icons/fi";
import useTheme from "../hooks/useTheme";

interface ThemeToggleProps {
  compact?: boolean;
}

function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`theme-toggle inline-flex items-center gap-2 rounded-full border px-1.5 py-1.5 transition-all duration-300 hover:scale-[1.02] ${
        compact ? "h-10 w-10 justify-center px-0" : "h-11"
      }`}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Dark mode" : "Light mode"}
    >
      {compact ? (
        isLight ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />
      ) : (
        <>
          <span
            className={`theme-toggle-thumb relative inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 ${
              isLight ? "translate-x-0" : "translate-x-0"
            }`}
          >
            {isLight ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
          </span>
          <span className="pr-3 text-sm font-medium">
            {isLight ? "Dark mode" : "Light mode"}
          </span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
