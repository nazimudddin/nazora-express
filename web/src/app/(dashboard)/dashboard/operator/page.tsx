import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function OperatorOverviewPage() {
  return (
    <DashboardShell
      role="Operator"
      title="Operator Overview"
      description="Track your fleet status, scheduled departures, and passenger bookings."
      stats={[
        { label: "My Buses", value: "0", hint: "Registered coaches" },
        { label: "Scheduled Trips", value: "0", hint: "Upcoming departures" },
        { label: "Today's Bookings", value: "0", hint: "Confirmed seats" },
      ]}
    />
  );
}
