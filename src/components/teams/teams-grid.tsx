"use client";

import { useTeams } from "@/hooks/use-teams";
import { TeamCard } from "./team-card";

export function TeamsGrid() {
  const { data: teams, isLoading, isError } = useTeams();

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
          isPrivate={false} // Would come from data in real app
          members={[{ id: team.userId, avatarUrl: "https://i.pravatar.cc/150?img=11" }]} // Mocking member avatars
          totalMembersCount={team._count?.members || 1}
          activeTasks={team._count?.tasks || 0}
          actionText="View Details"
          actionIcon={team.userId === "currentUser" ? "arrow_forward" : "group_add"}
          href={`/teams/${team.id}`}
        />
      ))}
    </div>
  );
}
