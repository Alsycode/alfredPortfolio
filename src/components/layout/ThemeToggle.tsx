"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** Icons swap with CSS (`dark:` variant), so there is no hydration flash. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={`inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-fg/40 ${className}`}
    >
      <Sun aria-hidden className="hidden size-[18px] dark:block" />
      <Moon aria-hidden className="block size-[18px] dark:hidden" />
      <span className="sr-only">Toggle light or dark theme</span>
    </button>
  );
}
