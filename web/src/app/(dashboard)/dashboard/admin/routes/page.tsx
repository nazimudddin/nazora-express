import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminRoutesPage() {
  return (
    <DashboardShell
      role="Admin"
      title="Routes"
      description="Configure intercity corridors, boarding stops, and base fare rules."
      stats={[
        { label: "Active Routes", value: "0", hint: "Published corridors" },
        { label: "Stops", value: "0", hint: "Boarding & drop-off points" },
        { label: "Avg. Distance", value: "0 km", hint: "Across active routes" },
      ]}
    />
  );
}
