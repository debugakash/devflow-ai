import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Plus,
  Sparkles,
} from "lucide-react";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { RecentActivity } from "@/components/dashboard/recent-activity";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground lg:flex">
      <AppSidebar />

      <div className="min-w-0 flex-1">
        <AppHeader />

        <main className="mx-auto max-w-[1600px] space-y-8 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                <Sparkles size={14} />
                Your project memory workspace
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Good to see you again.
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Connect your repositories, understand your codebase, and keep
                your project knowledge in sync.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Plus size={17} />
              Import repository
            </button>
          </section>

          <section className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-12 size-52 rounded-full border border-white/10" />

            <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <GitBranch size={22} />
                </div>

                <p className="text-xs font-medium uppercase tracking-[0.16em] text-indigo-300">
                  Get started
                </p>

                <h2 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  Your next project deserves a better memory.
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Import a GitHub repository to start building a searchable
                  history of your code, decisions, and documentation.
                </p>
              </div>

              <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-muted"
                >
                  <GitBranch size={17} />
                  Import from GitHub
                  <ArrowRight size={15} />
                </button>

                <p className="text-center text-xs text-slate-400">
                  Start with one repository
                </p>
              </div>
            </div>
          </section>

          <OverviewCards />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,1fr)]">
            <RecentActivity />

            <section className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    Project intelligence
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    What you can explore with DevFlow AI
                  </p>
                </div>

                <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Sparkles size={18} />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-indigo-500" />
                    <p className="text-sm font-medium text-foreground">
                      Ask your project
                    </p>
                    <span className="ml-auto rounded-md bg-muted px-2 py-1 text-[10px] font-medium text-muted-foreground">
                      Planned
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Get answers grounded in commits and project documents, with
                    evidence you can verify.
                  </p>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-amber-500" />
                    <p className="text-sm font-medium text-foreground">
                      Documentation consistency
                    </p>
                    <span className="ml-auto rounded-md bg-muted px-2 py-1 text-[10px] font-medium text-muted-foreground">
                      Planned
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Identify possible mismatches between implementation and
                    documentation for human review.
                  </p>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-emerald-500" />
                    <p className="text-sm font-medium text-foreground">
                      Architecture decision records
                    </p>
                    <span className="ml-auto rounded-md bg-muted px-2 py-1 text-[10px] font-medium text-muted-foreground">
                      Planned
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Preserve the reasoning behind important technical decisions
                    in one searchable workspace.
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Explore the roadmap
                <ArrowUpRight size={15} />
              </button>
            </section>
          </div>

          <footer className="border-t border-border pt-5 text-xs text-muted-foreground">
            DevFlow AI · Project memory for software teams
          </footer>
        </main>
      </div>
    </div>
  );
}
