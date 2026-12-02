import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function OperatorTripsPage() {
  return (
    <DashboardShell
      role="Operator"
      title="Manage Trips"
      description="Create departure schedules, assign buses to routes, and adjust ticket fares."
      stats={[
        { label: "Upcoming Trips", value: "0", hint: "Open for booking" },
        { label: "In Transit", value: "0", hint: "Currently running" },
        { label: "Completed", value: "0", hint: "Finished journeys" },
      ]}
    />
  );
}
