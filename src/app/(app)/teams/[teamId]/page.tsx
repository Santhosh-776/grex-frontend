"use client";

import { use } from "react";
import { useState } from "react";
import { useTeamDetails } from "@/hooks/use-teams";
import { TeamBreadcrumbs } from "@/components/team-details/team-breadcrumbs";
import { TeamHeader } from "@/components/team-details/team-header";
import { TeamTabs } from "@/components/team-details/team-tabs";
import { TeamAbout } from "@/components/team-details/team-about";
import { TeamFiles } from "@/components/team-details/team-files";
import { TeamMembers } from "@/components/team-details/team-members";
import { TeamFilesView } from "@/components/team-details/team-files-view";
import { TeamPeopleView } from "@/components/team-details/people/team-people-view";
import { TeamSettingsView } from "@/components/team-details/team-settings-view";
import { TeamTasksView } from "@/components/team-details/tasks/team-tasks-view";
import { TeamOverviewSkeleton } from "@/components/skeletons/team-overview-skeleton";

export default function TeamDetailsPage({ params }: { params: Promise<{ teamId: string }> }) {
  // Unwrap the params Promise using React.use()
  const { teamId } = use(params);

  const { data: team, isLoading, isError } = useTeamDetails(teamId);
  const [activeTab, setActiveTab] = useState("Overview");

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
      ) : activeTab !== "Tasks" && activeTab !== "Settings" ? (
        <TeamHeader
          icon={team.icon || "group"}
          name={team.name}
          description={team.shortDescription || team.description || ""}
        />
      ) : null}

      <TeamTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === "Overview" && (
        <>
          {isLoading || !team ? (
            <TeamOverviewSkeleton />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
              {/* Left Column (Description & Files) */}
              <div className="col-span-1 lg:col-span-8 flex flex-col gap-md">
                <TeamAbout description={team.description || ""} tags={team.tags} />
                <TeamFiles
                  files={team.recentFiles}
                  onViewAll={() => setActiveTab("Files")}
                />
              </div>

              {/* Right Column (Team Members) */}
              <div className="col-span-1 lg:col-span-4">
                <TeamMembers
                  totalCount={team._count?.members || 0}
                  members={team.members}
                  onViewAll={() => setActiveTab("People")}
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

      {activeTab === "Settings" && (
        <>

          <TeamSettingsView teamId={teamId} />
        </>
      )}

      {activeTab !== "Overview" && activeTab !== "Files" && activeTab !== "People" && activeTab !== "Settings" && activeTab !== "Tasks" && (
        <div className="py-xl text-center border-2 border-dashed border-outline-variant rounded-xl text-on-surface-variant font-body-lg">
          {activeTab} features coming soon!
        </div>
      )}
    </>
  );
}
