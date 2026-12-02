import {
  ArrowUpRight,
  BookOpenText,
  FileText,
  GitCommitHorizontal,
  GitPullRequest,
} from "lucide-react";

const overviewItems = [
  {
    label: "Repositories",
    value: "03",
    description: "Projects in your workspace",
    icon: BookOpenText,
    iconClass:
      "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400",
  },
  {
    label: "Commits indexed",
    value: "248",
    description: "Across imported repositories",
    icon: GitCommitHorizontal,
    iconClass:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400",
  },
  {
    label: "Documents",
    value: "36",
    description: "Project knowledge sources",
    icon: FileText,
    iconClass:
      "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400",
  },
  {
    label: "Open reviews",
    value: "05",
    description: "Items awaiting your attention",
    icon: GitPullRequest,
    iconClass:
      "bg-violet-500/10 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400",
  },
];

export function OverviewCards() {
  return (
    <section aria-label="Workspace overview">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">
          Workspace overview
        </h2>
        <span className="text-xs text-muted-foreground">All projects</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewItems.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="group rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex size-10 items-center justify-center rounded-lg ${item.iconClass}`}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>

              <p className="mt-5 text-sm text-muted-foreground">{item.label}</p>

              <p className="mt-1 text-2xl font-semibold tracking-tight text-card-foreground">
                {item.value}
              </p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
