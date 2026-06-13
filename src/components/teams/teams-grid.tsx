"use client";

import { useTeams } from "@/hooks/use-teams";
import { TeamCard } from "./team-card";
import { useAuth } from "@/hooks/use-auth";

export function TeamsGrid() {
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
