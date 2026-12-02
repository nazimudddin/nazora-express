import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function OperatorBusesPage() {
  return (
    <DashboardShell
      role="Operator"
      title="My Buses"
      description="Add and manage your coaches, seat layouts, and onboard amenities."
      stats={[
        { label: "Active Coaches", value: "0", hint: "Ready for assignment" },
        { label: "Total Seats", value: "0", hint: "Combined fleet capacity" },
        { label: "Pending Approval", value: "0", hint: "Awaiting admin review" },
      ]}
    />
  );
}
