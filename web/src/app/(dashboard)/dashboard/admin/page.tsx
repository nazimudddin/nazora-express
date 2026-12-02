import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminOverviewPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Admin Overview"
      description="Monitor platform activity, fleet utilization, bookings, and revenue across Nazora Express."
      stats={[
        { label: "Total Users", value: "0", hint: "Passengers & operators" },
        { label: "Active Buses", value: "0", hint: "Registered fleet vehicles" },
        { label: "Total Bookings", value: "0", hint: "Confirmed ticket orders" },
      ]}
    />
  );
}
