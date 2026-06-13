"use client";

import { useDashboardStats } from "@/hooks/use-dashboard";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { DashboardOverviewSkeleton } from "@/components/ui/skeletons/dashboard-overview-skeleton";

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
      <div className="flex flex-col md:flex-row justify-between items-end gap-md">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary tracking-tight">
            Good Morning, {firstName}.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
            Here is what's happening across your workspace today.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <Link href="/teams" className="bg-surface-container-lowest text-secondary font-label-md text-label-md px-4 py-2 rounded-lg border border-outline-variant shadow-level-1 hover:bg-surface-container-low transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">
              group_add
            </span>
            New Team
          </Link>

        </div>
      </div>

      {/* Bento Grid Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Card: Active Teams */}
        <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-sm">
            <h2 className="font-headline-md text-headline-md text-primary">
              Active Teams
            </h2>
            <div className="p-2 bg-secondary-container rounded-lg text-on-secondary-container">
              <span className="material-symbols-outlined">groups</span>
            </div>
          </div>
          <div className="my-lg">
            <div className="text-[64px] leading-none font-bold text-primary tracking-tighter">
              {stats.activeTeamsCount}
            </div>
            <p className="font-body-sm text-body-sm text-secondary mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                trending_up
              </span>
              Joined recently
            </p>
          </div>
          <div className="flex gap-2 mt-auto">
            {/* Team Avatars */}
            <div className="flex -space-x-2">
              {stats.recentTeams.map((team) => (
                <img
                  key={team.id}
                  alt={team.name}
                  title={team.name}
                  className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover"
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(team.name)}&background=random`}
                />
              ))}
              {stats.activeTeamsCount > stats.recentTeams.length && (
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant z-10">
                  +{stats.activeTeamsCount - stats.recentTeams.length}
                </div>
              )}
            </div>
            <Link href="/teams" className="ml-auto text-primary font-label-md text-label-md hover:underline">
              View all
            </Link>
          </div>
        </div>

        {/* Card: Tasks Due Today */}
        <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-md text-headline-md text-primary">
              Tasks Due Today
            </h2>
            <Button variant="unstyled" size="none" className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </Button>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            {stats.tasksDueToday.length === 0 ? (
              <div className="text-body-sm text-on-surface-variant italic py-4 text-center">
                No tasks due soon. Relax!
              </div>
            ) : (
              stats.tasksDueToday.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F4F6F1] transition-colors border-b border-surface-container last:border-0 cursor-pointer group">
                  <div className="mt-0.5 w-5 h-5 rounded border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                  <div className="flex-1">
                    <div className="font-label-md text-label-md text-primary">
                      {task.title}
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      {task.teamName}
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-label-sm text-label-sm ${
                    task.priority === "HIGH" ? "bg-error-container text-on-error-container" :
                    task.priority === "MEDIUM" ? "bg-surface-container-high text-on-surface-variant" :
                    "bg-secondary-container text-on-secondary-container"
                  }`}>
                    {task.priority === "HIGH" ? "High" : task.priority === "MEDIUM" ? "Medium" : "Low"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Card: Upcoming Meetings */}
        <div className="md:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-md text-headline-md text-primary">
              Schedule
            </h2>
          </div>
          <div className="relative pl-6 border-l-2 border-surface-container-high flex flex-col gap-md mt-2">
            {/* Meeting Node */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-3 h-3 bg-primary rounded-full border-2 border-surface-container-lowest"></div>
              <div className="font-label-md text-label-md text-primary">
                10:00 AM
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                Design Sync
              </div>
              <div className="flex items-center gap-1 mt-1 text-secondary font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[14px]">
                  videocam
                </span>{" "}
                Zoom
              </div>
            </div>

            {/* Meeting Node */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-3 h-3 bg-surface-container-high rounded-full border-2 border-surface-container-lowest"></div>
              <div className="font-label-md text-label-md text-primary">
                1:30 PM
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                All-Hands Prep
              </div>
              <div className="flex items-center gap-1 mt-1 text-secondary font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[14px]">
                  meeting_room
                </span>{" "}
                Room 4B
              </div>
            </div>

            {/* Meeting Node */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-3 h-3 bg-surface-container-high rounded-full border-2 border-surface-container-lowest"></div>
              <div className="font-label-md text-label-md text-primary">
                4:00 PM
              </div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                Client Presentation
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
