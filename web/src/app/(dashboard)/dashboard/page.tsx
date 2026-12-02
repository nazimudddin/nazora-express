"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

const ROLE_ROUTES: Record<string, string> = {
  admin: "/dashboard/admin",
  passenger: "/dashboard/passenger",
  operator: "/dashboard/operator",
};

/**
 * Redirects authenticated users from `/dashboard` to their role-specific home.
 */
export default function DashboardIndexPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    const role = (session.user as { role?: string }).role ?? "passenger";
    router.replace(ROLE_ROUTES[role] ?? "/dashboard/passenger");
  }, [isPending, router, session]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center p-6">
      <p className="text-sm text-muted-foreground">Loading your dashboard...</p>
    </div>
  );
}
