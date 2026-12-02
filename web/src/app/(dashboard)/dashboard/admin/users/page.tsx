import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminUsersPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Users"
      description="View and manage passenger, operator, and administrator accounts."
      stats={[
        { label: "Passengers", value: "0", hint: "Registered travelers" },
        { label: "Operators", value: "0", hint: "Verified fleet partners" },
        { label: "Admins", value: "0", hint: "Platform administrators" },
      ]}
    />
  );
}
