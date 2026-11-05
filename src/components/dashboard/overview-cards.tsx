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
    iconClass: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Commits indexed",
    value: "248",
    description: "Across imported repositories",
    icon: GitCommitHorizontal,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Documents",
    value: "36",
    description: "Project knowledge sources",
    icon: FileText,
    iconClass: "bg-amber-50 text-amber-600",
  },
  {
    label: "Open reviews",
    value: "05",
    description: "Items awaiting your attention",
    icon: GitPullRequest,
    iconClass: "bg-violet-50 text-violet-600",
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
              className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex size-10 items-center justify-center rounded-lg ${item.iconClass}`}
                >
                  <Icon size={19} strokeWidth={1.8} />
                </div>
                <ArrowUpRight size={16} className="text-muted-foreground" />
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
