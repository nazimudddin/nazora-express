"use client";

import { authClient } from "@/lib/auth-client";

/**
 * Displays the signed-in user's basic account details for profile pages.
 */
export function ProfileSummary() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Loading profile...
      </div>
    );
  }

  const user = session?.user as
    | { name?: string; email?: string; role?: string }
    | undefined;

  if (!user) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Sign in to view your profile details.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs">
      <dl className="grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Full Name
          </dt>
          <dd className="mt-1 text-sm font-semibold">
            {user.name || "Not provided"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Email Address
          </dt>
          <dd className="mt-1 text-sm font-semibold">
            {user.email || "Not provided"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Account Role
          </dt>
          <dd className="mt-1 text-sm font-semibold capitalize">
            {user.role || "passenger"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
