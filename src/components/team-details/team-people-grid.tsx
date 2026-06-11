import { TeamMember } from "@/types";
import { TeamPeopleCard } from "./team-people-card";

interface TeamPeopleGridProps {
  members: TeamMember[];
  teamId: string;
}

export function TeamPeopleGrid({ members, teamId }: TeamPeopleGridProps) {
  if (members.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 text-on-surface-variant bg-surface-container-lowest border border-outline-variant rounded-lg shadow-sm">
        <span className="material-symbols-outlined text-4xl mb-4 opacity-50">group_off</span>
        <p className="font-body-md">No members found matching your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {members.map((member) => (
        <TeamPeopleCard key={member.id} member={member} teamId={teamId} />
      ))}
    </div>
  );
}
