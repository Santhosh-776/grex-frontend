"use client";

import { use, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTeamDetails } from "@/hooks/use-teams";
import { TeamBreadcrumbs } from "@/components/team-details/team-breadcrumbs";
import { TeamHeader } from "@/components/team-details/team-header";
import { TeamTabs } from "@/components/team-details/team-tabs";
import { TeamAbout } from "@/components/team-details/team-about";
import { TeamFiles } from "@/components/team-details/files/team-files";
import { TeamMembers } from "@/components/team-details/team-members";
import { TeamFilesView } from "@/components/team-details/files/team-files-view";
import { TeamPeopleView } from "@/components/team-details/people/team-people-view";
import { TeamSettingsView } from "@/components/team-details/settings/team-settings-view";
import { TeamTasksView } from "@/components/team-details/tasks/team-tasks-view";
import { TeamOverviewSkeleton } from "@/components/ui/skeletons/team-overview-skeleton";
import { useTeamRole } from "@/hooks/use-team-role";
import { useSocket } from "@/context/socket-context";
import { useQueryClient } from "@tanstack/react-query";

export default function TeamDetailsPage({ params }: { params: Promise<{ teamId: string }> }) {
  const { teamId } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "Overview";

  const queryClient = useQueryClient();
  const { joinTeam, leaveTeam, isConnected, socket } = useSocket();

  useEffect(() => {
    joinTeam(teamId);
    return () => {
      leaveTeam(teamId);
    };
  }, [teamId, isConnected]);

  useEffect(() => {
    if (!socket) return;

    const handleMembersChange = (data: any) => {
      console.log("WebSocket event [members:changed]:", data);
      queryClient.invalidateQueries({ queryKey: ["teams", teamId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    };

    socket.on("members:changed", handleMembersChange);

    return () => {
      socket.off("members:changed", handleMembersChange);
    };
  }, [socket, teamId, queryClient]);

  const setActiveTab = (tab: string) => {
    router.push(`?tab=${tab}`, { scroll: false });
  };

  const { data: team, isLoading, isError } = useTeamDetails(teamId);
  const { canManageSettings } = useTeamRole(teamId);


  if (isError) {
    return (
      <div className="text-center py-xl text-error font-body-lg">
        Failed to load team details. Please try again.
      </div>
    );
  }

  return (
    <>
      <TeamBreadcrumbs teamName={team?.name} isLoading={isLoading} />

      {isLoading || !team ? (
        <div className="animate-pulse">
          <div className="h-16 w-16 bg-surface-container-high rounded-xl mb-4"></div>
          <div className="h-8 w-64 bg-surface-container-high rounded mb-2"></div>
          <div className="h-4 w-96 bg-surface-container-high rounded mb-8"></div>
        </div>
      ) : activeTab === "Overview" ? (
        <TeamHeader
          icon="group"
          name={team.name}
          description={team.description || ""}
        />
      ) : null}

      <TeamTabs teamId={teamId} activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "Overview" && (
        <>
          {isLoading || !team ? (
            <TeamOverviewSkeleton />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
              {/* Left Column (Description & Files) */}
              <div className="col-span-1 lg:col-span-8 flex flex-col gap-md">
                <TeamAbout description={team.description || ""} tags={team.tags || []} />
                <TeamFiles
                  files={team.recentFiles || []}
                  onViewAll={() => setActiveTab("Files")}
                />
              </div>

              {/* Right Column (Team Members) */}
              <div className="col-span-1 lg:col-span-4">
                <TeamMembers
                  teamId={teamId}
                  totalCount={team._count?.members || 0}
                  members={team.members || []}
                  onViewAll={() => setActiveTab("People")}
                  onInvite={() => setActiveTab("People")}
                />
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === "Files" && (
        <TeamFilesView teamId={teamId} />
      )}

      {activeTab === "Tasks" && (
        <TeamTasksView teamId={teamId} />
      )}

      {activeTab === "People" && (
        <TeamPeopleView teamId={teamId} />
      )}

      {activeTab === "Settings" && canManageSettings && (
        <TeamSettingsView teamId={teamId} />
      )}

    </>
  );
}
