"use client";

import { useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";

const subscribe = () => () => {};

function ThemeTogglePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="size-9 rounded-lg border border-border"
    />
  );
}

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const { resolvedTheme, setTheme } = useTheme();
  const [isRippling, setIsRippling] = useState(false);

  if (!mounted) {
    return <ThemeTogglePlaceholder />;
  }

  const isDark = resolvedTheme === "dark";

  function handleRipple() {
    setIsRippling(false);

    requestAnimationFrame(() => {
      setIsRippling(true);
    });
  }

  function handleThemeToggle(event: MouseEvent<HTMLButtonElement>) {
    const nextTheme = isDark ? "light" : "dark";

    // Fallback for browsers without View Transition API support.
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // Find the center of the clicked theme button.
    const rect = event.currentTarget.getBoundingClientRect();

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Calculate a radius large enough to cover the entire viewport.
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;

    root.style.setProperty("--theme-transition-x", `${x}px`);
    root.style.setProperty("--theme-transition-y", `${y}px`);
    root.style.setProperty("--theme-transition-radius", `${radius}px`);

    document.startViewTransition(() => {
      setTheme(nextTheme);
    });
  }

  return (
    <button
      type="button"
      onClick={(event) => {
        handleRipple();
        handleThemeToggle(event);
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`relative theme-toggle-button isolate flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground active:scale-90 ${
        isRippling ? "is-rippling" : ""
      }`}
    >
      <span key={resolvedTheme} className="theme-toggle-icon">
        {isDark ? (
          <Sun key="sun" className="theme-toggle-icon" size={18} />
        ) : (
          <Moon key="moon" className="theme-toggle-icon" size={18} />
        )}
      </span>
    </button>
  );
}
