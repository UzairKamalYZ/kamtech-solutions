import { Moon, Sun } from "lucide-react";

export const THEME_KEY = "kamtech-theme";

/** The `dark` class on <html> is the source of truth; an inline script in __root restores it. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
        } catch {
          // Storage can be blocked; the theme still applies to this visit.
        }
      }}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-surface"
    >
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  );
}
