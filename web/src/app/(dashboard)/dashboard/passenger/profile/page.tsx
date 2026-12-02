import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ProfileSummary } from "@/components/dashboard/profile-summary";

export default function PassengerProfilePage() {
  return (
    <DashboardShell
      role="Passenger"
      title="My Profile"
      description="Review your passenger account information and contact details."
    >
      <ProfileSummary />
    </DashboardShell>
  );
}
