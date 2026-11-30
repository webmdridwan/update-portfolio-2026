import { useTheme } from "next-themes";
import React from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-200 hover:bg-hover"
      >
        <FiMoon className="size-4 dark:hidden" />
        <FiSun className="hidden size-4 dark:block" />
      </button>
    </div>
  );
}

