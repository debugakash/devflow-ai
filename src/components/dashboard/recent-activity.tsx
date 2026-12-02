import {
  ArrowRight,
  FileText,
  GitCommitHorizontal,
  GitPullRequest,
  MessageSquareText,
} from "lucide-react";

const activities = [
  {
    type: "commit",
    title: "Refactor authentication middleware",
    repository: "acme/api-service",
    author: "Olivia Chen",
    time: "18 minutes ago",
    icon: GitCommitHorizontal,
    iconClass:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400",
  },
  {
    type: "document",
    title: "Updated API architecture decisions",
    repository: "acme/api-service",
    author: "Marcus Lee",
    time: "1 hour ago",
    icon: FileText,
    iconClass:
      "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400",
  },
  {
    type: "pull-request",
    title: "Add caching to project search",
    repository: "acme/dev-portal",
    author: "Sarah Kim",
    time: "3 hours ago",
    icon: GitPullRequest,
    iconClass:
      "bg-violet-500/10 text-violet-600 dark:bg-violet-400/10 dark:text-violet-400",
  },
  {
    type: "discussion",
    title: "Discuss database migration strategy",
    repository: "acme/platform",
    author: "James Wilson",
    time: "Yesterday",
    icon: MessageSquareText,
    iconClass:
      "bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400",
  },
];

export function RecentActivity() {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-card-foreground">
            Recent activity
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            The latest changes across your workspace
          </p>
        </div>

        <button
          type="button"
          className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
        >
          View all
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </div>

      <div className="divide-y divide-border">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article
              key={`${activity.type}-${activity.title}`}
              className="group flex flex-col gap-2 px-5 py-4 transition-colors duration-200 hover:bg-accent/40 sm:flex-row sm:items-start sm:gap-3"
            >
              <div
                className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${activity.iconClass}`}
              >
                <Icon size={17} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-5 text-card-foreground transition-colors group-hover:text-primary">
                  {activity.title}
                </p>

                <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
                  <span>{activity.repository}</span>
                  <span aria-hidden="true" className="text-muted-foreground/60">
                    ·
                  </span>
                  <span>{activity.author}</span>
                </p>
              </div>

              <time className="pl-12 text-xs text-muted-foreground sm:shrink-0 sm:pl-0 sm:pt-1 sm:text-right">
                {activity.time}
              </time>
            </article>
          );
        })}
      </div>
    </section>
  );
}
