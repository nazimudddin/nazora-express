import type { ReactNode } from "react";

interface DashboardStat {
  label: string;
  value: string;
  hint: string;
}

interface DashboardShellProps {
  role: "Admin" | "Passenger" | "Operator";
  title: string;
  description: string;
  stats?: DashboardStat[];
  children?: ReactNode;
}

/**
 * Shared layout shell for dashboard pages so role sections stay visually consistent.
 */
export function DashboardShell({
  role,
  title,
  description,
  stats,
  children,
}: DashboardShellProps) {
  return (
    <section className="mx-auto w-full max-w-6xl space-y-6 p-6">
      <header className="space-y-1.5 border-b border-border pb-4">
        <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          {role}
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      {stats && stats.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xs"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
            </div>
          ))}
        </div>
      )}

      {children ?? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
          <p className="text-sm font-medium text-foreground">
            {title} workspace is ready
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Connect this view to backend data and actions when ready.
          </p>
        </div>
      )}
    </section>
  );
}
