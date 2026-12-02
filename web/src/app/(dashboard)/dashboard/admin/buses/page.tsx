import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminBusesPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Buses"
      description="Inspect all registered coaches, seating capacities, and approval statuses."
      stats={[
        { label: "Total Fleet", value: "0", hint: "All coaches in system" },
        { label: "In Service", value: "0", hint: "Approved & active" },
        { label: "Maintenance", value: "0", hint: "Temporarily unavailable" },
      ]}
    />
  );
}
