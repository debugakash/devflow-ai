import {
  Bell,
  ChevronDown,
  CircleHelp,
  GitBranch,
  Plus,
  Search,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Workspace</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">Overview</span>
        </div>
        <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
          Your team&apos;s knowledge, connected.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <button
          type="button"
          aria-label="Search"
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:hidden"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:flex"
        >
          <CircleHelp size={16} />
          <span>Help</span>
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-indigo-500" />
        </button>

        <div className="hidden h-8 w-px bg-border sm:block" />

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:px-4"
        >
          <Plus size={16} />
          <GitBranch size={17} />
          <span className="hidden sm:inline">Import repository</span>
          <span className="sm:hidden">Import</span>
          <ChevronDown
            size={14}
            className="hidden text-muted-foreground sm:block"
          />
        </button>
      </div>
    </header>
  );
}
