"use client";

import { useTeams } from "@/hooks/use-teams";
import { TeamCard } from "./team-card";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

interface TeamsGridProps {
  onCreateTeamClick?: () => void;
}

export function TeamsGrid({ onCreateTeamClick }: TeamsGridProps) {
  const { data: teams, isLoading, isError } = useTeams();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-64 rounded-xl bg-surface-container-high animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (isError || !teams) {
    return <div className="text-error">Failed to load teams.</div>;
  }

  if (teams.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 border border-dashed border-outline-variant bg-surface-container-low rounded-2xl w-1/2 mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-[32px] select-none">group_add</span>
        </div>
        <h3 className="font-display-md text-title-lg text-on-surface mb-2">
          No teams found
        </h3>
        <p className="font-body-md text-on-surface-variant mb-6">
          Create a team to start collaborating on projects, sharing tasks, and inviting members.
        </p>
        {onCreateTeamClick && (
          <Button
            variant="default"
            size="none"
            onClick={onCreateTeamClick}
            className="hover:bg-on-primary-fixed-variant font-label-md px-6 py-3 rounded-lg shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] hover:shadow-[0_4px_12px_-2px_rgba(26,48,43,0.08)] transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Create Your First Team
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
      {teams.map((team) => (
        <TeamCard
          key={team.id}
          icon="group"
          title={team.name}
          description={team.description || "No description available."}
          isPrivate={false} // Currently not supported in backend
          members={(team.members || []).map(m => ({
            id: m.userId,
            avatarUrl: m.user?.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(m.user?.name || "User")}&background=random`
          }))}
          totalMembersCount={team.members?.length || 1}
          activeTasks={0} // Real tasks count would require a separate query or backend adjustment
          actionText="View Details"
          actionIcon={team.createdBy === user?.id ? "arrow_forward" : "group"}
          href={`/teams/${team.id}`}
        />
      ))}
    </div>
  );
}
