"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  GitBranch,
  Menu,
  Plus,
  Search,
  X,
} from "lucide-react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function AppHeader() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!isMobileNavOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileNavOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileNavOpen]);

  const closeMobileNav = () => setIsMobileNavOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex min-h-18 items-center justify-between gap-2 border-b border-border bg-background/95 px-3 backdrop-blur-xl sm:gap-4 sm:px-6 lg:px-8">
        {/* Mobile menu + Page context */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label={
              isMobileNavOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileNavOpen((open) => !open)}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95 lg:hidden"
          >
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="hidden sm:inline">Workspace</span>
              <span className="hidden text-muted-foreground/60 sm:inline">
                /
              </span>
              <span className="truncate font-medium text-foreground">
                Overview
              </span>
            </div>

            <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
              Your team&apos;s knowledge, connected.
            </p>
          </div>
        </div>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          <ThemeToggle />

          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            title="Search"
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95"
          >
            <Search size={18} />
          </button>

          {/* Help */}
          <button
            type="button"
            aria-label="Help"
            title="Help"
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95 sm:w-auto sm:gap-2 sm:border sm:border-border sm:px-3 sm:py-2 sm:text-sm"
          >
            <CircleHelp size={17} />
            <span className="hidden sm:inline">Help</span>
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            title="Notifications"
            className="relative flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground active:scale-95"
          >
            <Bell size={18} />

            <span
              aria-hidden="true"
              className="absolute right-2 top-2 size-2 rounded-full border-2 border-background bg-primary"
            />
          </button>

          <div className="mx-1 hidden h-8 w-px bg-border sm:block" />

          {/* Import repository */}
          <button
            type="button"
            className="group hidden cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md active:scale-[0.98] sm:flex"
          >
            <Plus
              size={16}
              className="transition-transform duration-200 group-hover:rotate-90"
            />

            <GitBranch size={17} />

            <span>Import repository</span>

            <ChevronDown
              size={14}
              className="text-primary-foreground/70 transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileNav}
            className="absolute inset-0 cursor-pointer bg-black/50 backdrop-blur-[2px]"
          />

          {/* Drawer */}
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 left-0 w-[min(18rem,85vw)] animate-in slide-in-from-left duration-200"
          >
            <AppSidebar mobile onNavigate={closeMobileNav} />
          </div>
        </div>
      )}
    </>
  );
}
