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

interface AppSidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard, active: true },
  { label: "Project Memory", href: "#project-memory", icon: BookOpenText },
  { label: "Commits", href: "#commits", icon: GitCommitHorizontal },
  { label: "Documentation", href: "#documentation", icon: FileText },
];

export function AppSidebar({ mobile = false, onNavigate }: AppSidebarProps) {
  const asideClass = mobile
    ? "flex h-full w-full flex-col overflow-y-auto border-r border-border bg-background"
    : "hidden w-full shrink-0 flex-col border-b border-border bg-background lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:self-start lg:overflow-y-auto lg:border-r lg:border-b-0";

  return (
    <aside className={asideClass}>
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-200 hover:scale-105">
          <Workflow size={22} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="font-semibold tracking-tight text-foreground">
            DevFlow AI
          </p>
          <p className="text-xs text-muted-foreground">Project intelligence</p>
        </div>
      </div>

      {/* Workspace search */}
      <div className="px-4 pb-4">
        <div className="group flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2.5 transition-colors duration-200 hover:border-ring/40 hover:bg-accent/60">
          <Search
            size={16}
            className="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          />

          <span className="flex-1 text-sm text-muted-foreground">
            Search workspace
          </span>

          <kbd className="rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground shadow-sm">
            Ctrl K
          </kbd>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        aria-label="Main navigation"
        className={`flex gap-1 px-3 pb-3 ${
          mobile ? "flex-col" : "overflow-x-auto lg:flex-col"
        }`}
      >
        <p
          className={`px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground ${
            mobile ? "block" : "hidden lg:block"
          }`}
        >
          Workspace
        </p>

        {navigation.map(({ label, href, icon: Icon, active }) => (
          <a
            key={label}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group relative flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
              active
                ? "bg-accent font-medium text-accent-foreground shadow-sm"
                : "text-muted-foreground hover:bg-accent/70 hover:text-accent-foreground"
            }`}
          >
            {active && (
              <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-r-full bg-primary" />
            )}

            <Icon
              size={18}
              strokeWidth={1.8}
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
            />

            {label}
          </a>
        ))}
      </nav>

      {/* Intelligence navigation */}
      <div className={mobile ? "px-4" : "hidden px-4 lg:block"}>
        <div className="my-2 border-t border-border" />

        <p className="px-2 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Intelligence
        </p>

        <a
          href="#consistency-review"
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-accent/70 hover:text-accent-foreground"
        >
          <Sparkles
            size={18}
            strokeWidth={1.8}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          Consistency review
        </a>
      </div>

      {/* Bottom section */}
      <div
        className={`mt-auto px-4 pb-4 ${mobile ? "block" : "hidden lg:block"}`}
      >
        <div className="mb-3 rounded-xl border border-border bg-muted/50 p-3 transition-colors duration-200 hover:bg-accent/50">
          <div className="mb-2 flex items-center gap-2 text-foreground">
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles size={15} />
            </div>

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
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-accent/70 hover:text-accent-foreground"
        >
          <Settings2
            size={18}
            strokeWidth={1.8}
            className="transition-transform duration-200 group-hover:rotate-45"
          />
          Settings
        </a>

        <a
          href="#help"
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-accent/70 hover:text-accent-foreground"
        >
          <CircleHelp size={18} strokeWidth={1.8} />
          Help & feedback
        </a>

        {/* Workspace profile */}
        <div className="mt-3 flex items-center gap-3 border-t border-border pt-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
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
