"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@docshub/ui";

type Theme = "light" | "dark";

function resolveTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem("docshub-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleStorage = (event: StorageEvent) => {
    if (event.key === "docshub-theme") {
      onStoreChange();
    }
  };

  const handleThemeChange = () => {
    onStoreChange();
  };

  mediaQuery.addEventListener("change", handleThemeChange);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("docshub-theme-change", handleThemeChange);

  return () => {
    mediaQuery.removeEventListener("change", handleThemeChange);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("docshub-theme-change", handleThemeChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, resolveTheme, () => "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("docshub-theme", nextTheme);
    window.dispatchEvent(new Event("docshub-theme-change"));
  }

  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={toggleTheme}
      className="h-11 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-0)] px-3 text-[var(--text-main)] hover:border-[var(--secondary-hover-border)] hover:bg-[var(--secondary-hover-bg)] hover:text-[var(--secondary-hover-text)] cursor-pointer"
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      title={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
