import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function PassengerOverviewPage() {
  return (
    <DashboardShell
      role="Passenger"
      title="Passenger Overview"
      description="View your upcoming trips, recent tickets, and travel activity."
      stats={[
        { label: "Upcoming Trips", value: "0", hint: "Scheduled departures" },
        { label: "Completed Trips", value: "0", hint: "Past journeys" },
        { label: "Saved Routes", value: "0", hint: "Favorite corridors" },
      ]}
    />
  );
}
