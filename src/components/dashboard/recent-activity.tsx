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
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    type: "document",
    title: "Updated API architecture decisions",
    repository: "acme/api-service",
    author: "Marcus Lee",
    time: "1 hour ago",
    icon: FileText,
    iconClass:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
  {
    type: "pull-request",
    title: "Add caching to project search",
    repository: "acme/dev-portal",
    author: "Sarah Kim",
    time: "3 hours ago",
    icon: GitPullRequest,
    iconClass:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
  },
  {
    type: "discussion",
    title: "Discuss database migration strategy",
    repository: "acme/platform",
    author: "James Wilson",
    time: "Yesterday",
    icon: MessageSquareText,
    iconClass: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
  },
];

export function RecentActivity() {
  return (
    <section className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-card-foreground">
            Recent activity
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            The latest changes across your workspace
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          View all
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="divide-y divide-border">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article
              key={`${activity.type}-${activity.title}`}
              className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-accent/50"
            >
              <div
                className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${activity.iconClass}`}
              >
                <Icon size={17} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-5 text-card-foreground">
                  {activity.title}
                </p>
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {activity.repository}
                  <span className="mx-1.5 text-muted-foreground">·</span>
                  {activity.author}
                </p>
              </div>

              <time className="shrink-0 pt-1 text-right text-xs text-muted-foreground">
                {activity.time}
              </time>
            </article>
          );
        })}
      </div>
    </section>
  );
}
