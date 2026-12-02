import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminPaymentsPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Payments"
      description="Review transaction logs, operator payouts, and refund settlements."
      stats={[
        { label: "Gross Volume", value: "$0", hint: "Processed ticket sales" },
        { label: "Pending Payouts", value: "$0", hint: "Due to operators" },
        { label: "Refunds", value: "$0", hint: "Issued to passengers" },
      ]}
    />
  );
}
