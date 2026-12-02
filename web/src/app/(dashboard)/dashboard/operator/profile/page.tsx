import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ProfileSummary } from "@/components/dashboard/profile-summary";

export default function OperatorProfilePage() {
  return (
    <DashboardShell
      role="Operator"
      title="My Profile"
      description="Manage your operator account and contact information."
    >
      <ProfileSummary />
    </DashboardShell>
  );
}
