import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function PassengerBookingsPage() {
  return (
    <DashboardShell
      role="Passenger"
      title="My Bookings"
      description="Manage your reserved bus tickets, seat numbers, and boarding passes."
      stats={[
        { label: "Active Tickets", value: "0", hint: "Ready for boarding" },
        { label: "Pending Payment", value: "0", hint: "Incomplete checkouts" },
        { label: "Past Tickets", value: "0", hint: "Completed or cancelled" },
      ]}
    />
  );
}
