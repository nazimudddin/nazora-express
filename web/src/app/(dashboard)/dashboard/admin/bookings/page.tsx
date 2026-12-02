import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminBookingsPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Bookings"
      description="Track all ticket reservations, seat allocations, and cancellation requests."
      stats={[
        { label: "Confirmed", value: "0", hint: "Active reservations" },
        { label: "Pending", value: "0", hint: "Awaiting payment" },
        { label: "Cancelled", value: "0", hint: "Refunded or voided" },
      ]}
    />
  );
}
