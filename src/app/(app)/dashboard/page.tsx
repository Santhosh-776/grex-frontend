import { DashboardOverview } from "@/components/dashboard/overview";
import { ActivityFeed } from "@/components/dashboard/activity-feed";

export default function DashboardPage() {
  return (
    <>
      <DashboardOverview />
      <ActivityFeed />
    </>
  );
}
