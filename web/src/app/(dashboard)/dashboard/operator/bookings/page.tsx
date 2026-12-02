import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function OperatorBookingsPage() {
  return (
    <DashboardShell
      role="Operator"
      title="Bookings"
      description="View passenger manifests, seat occupancy, and check-in statuses for your trips."
      stats={[
        { label: "Confirmed Seats", value: "0", hint: "Across upcoming trips" },
        { label: "Checked In", value: "0", hint: "Boarded passengers" },
        { label: "Cancelled", value: "0", hint: "Released seats" },
      ]}
    />
  );
}
