"use client";

import { useDashboardStats } from "@/hooks/use-dashboard";
import { useAuth } from "@/hooks/use-auth";
import { DashboardOverviewSkeleton } from "@/components/ui/skeletons/dashboard-overview-skeleton";
import { DashboardHeader } from "./dashboard-header";
import { ActiveTeamsCard } from "./active-teams-card";
import { TasksDueTodayCard } from "./tasks-due-today-card";
import { ScheduleCard } from "./schedule-card";

export function DashboardOverview() {
  const { data: stats, isLoading, isError } = useDashboardStats();
  const { user } = useAuth();

  if (isLoading) {
    return <DashboardOverviewSkeleton />;
  }

  if (isError || !stats) {
    return <div className="text-error">Failed to load dashboard statistics.</div>;
  }

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <>
      {/* Welcome & Quick Actions Header */}
      <DashboardHeader firstName={firstName} />

      {/* Bento Grid Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Card: Active Teams */}
        <ActiveTeamsCard
          activeTeamsCount={stats.activeTeamsCount}
          recentTeams={stats.recentTeams}
        />

        {/* Card: Tasks Due Today */}
        <TasksDueTodayCard tasks={stats.tasksDueToday} />

        {/* Card: Upcoming Meetings */}
        <ScheduleCard />
      </div>
    </>
  );
}
