import {
  BookOpenText,
  CircleHelp,
  FileText,
  GitCommitHorizontal,
  LayoutDashboard,
  Search,
  Settings2,
  Sparkles,
  Workflow,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard, active: true },
  { label: "Project Memory", href: "#project-memory", icon: BookOpenText },
  { label: "Commits", href: "#commits", icon: GitCommitHorizontal },
  { label: "Documentation", href: "#documentation", icon: FileText },
];

export function AppSidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-border bg-background lg:sticky lg:top-0 lg:h-screen lg:self-start lg:overflow-y-auto lg:border-r lg:border-b-0 lg:w-64">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Workflow size={22} strokeWidth={1.8} />
        </div>
        <div className="min-w-0">
          <p className="font-semibold tracking-tight text-foreground">
            DevFlow AI
          </p>
          <p className="text-xs text-muted-foreground">Project intelligence</p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2.5">
          <Search size={16} className="shrink-0 text-muted-foreground" />
          <span className="flex-1 text-sm text-muted-foreground">
            Search workspace
          </span>
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground">
            Ctrl K
          </kbd>
        </div>
      </div>

      <nav
        aria-label="Main navigation"
        className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col"
      >
        <p className="hidden px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground lg:block">
          Workspace
        </p>

        {navigation.map(({ label, href, icon: Icon, active }) => (
          <a
            key={label}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              active
                ? "bg-accent font-medium text-accent-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </a>
        ))}
      </nav>

      <div className="hidden px-4 lg:block">
        <div className="my-2 border-t border-border" />
        <p className="px-2 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Intelligence
        </p>
        <a
          href="#consistency-review"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Sparkles size={18} strokeWidth={1.8} />
          Consistency review
        </a>
      </div>

      <div className="mt-auto hidden px-4 pb-4 lg:block">
        <div className="mb-3 rounded-xl border border-border bg-muted p-3">
          <div className="mb-2 flex items-center gap-2 text-foreground">
            <Sparkles size={16} />
            <span className="text-sm font-medium">
              Project memory, connected
            </span>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            Bring your code and documentation together in one searchable
            workspace.
          </p>
        </div>

        <a
          href="#settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <Settings2 size={18} strokeWidth={1.8} />
          Settings
        </a>
        <a
          href="#help"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <CircleHelp size={18} strokeWidth={1.8} />
          Help & feedback
        </a>
        <div className="mt-3 flex items-center gap-3 border-t border-border pt-4">
          <div className="flex size-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            AA
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              Your workspace
            </p>
            <p className="text-xs text-muted-foreground">Developer</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
