"use client";

import { Moon, Sun, MonitorSmartphone } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex w-full overflow-hidden rounded-full border border-[var(--color-line)] bg-[var(--color-soft)] p-1 opacity-50">
        <div className="h-9 flex-1" />
      </div>
    );
  }

  return (
    <div className="flex w-full overflow-hidden rounded-full border border-[var(--color-line)] bg-[var(--color-soft)] p-1">
      <button
        onClick={() => setTheme("light")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-sm font-medium transition-colors",
          theme === "light"
            ? "bg-surface text-[var(--color-ink)] shadow-sm"
            : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        )}
      >
        <Sun className="h-4 w-4" />
        <span>Claro</span>
      </button>

      <button
        onClick={() => setTheme("system")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-sm font-medium transition-colors",
          theme === "system"
            ? "bg-surface text-[var(--color-ink)] shadow-sm"
            : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        )}
      >
        <MonitorSmartphone className="h-4 w-4" />
        <span>Auto</span>
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-sm font-medium transition-colors",
          theme === "dark"
            ? "bg-surface text-[var(--color-ink)] shadow-sm"
            : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        )}
      >
        <Moon className="h-4 w-4" />
        <span>Escuro</span>
      </button>
    </div>
  );
}
