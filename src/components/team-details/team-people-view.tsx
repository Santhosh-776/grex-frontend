import { useState } from "react";
import { usePeople } from "@/hooks/use-people";
import { TeamPeopleToolbar } from "./team-people-toolbar";
import { TeamPeopleGrid } from "./team-people-grid";

import { TeamPeopleSkeleton } from "@/components/skeletons/team-people-skeleton";

interface TeamPeopleViewProps {
  teamId: string;
}

export function TeamPeopleView({ teamId }: TeamPeopleViewProps) {
  const { data: members, isLoading, isError } = usePeople(teamId);
  const [searchQuery, setSearchQuery] = useState("");

  if (isLoading) {
    return <TeamPeopleSkeleton />;
  }

  if (isError || !members) {
    return (
      <div className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[300px] flex items-center justify-center">
        <p className="text-error font-body-md">Failed to load team members.</p>
      </div>
    );
  }

  // Filter members locally
  const filteredMembers = members.filter(m => 
    m.user?.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.user?.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col max-w-7xl mx-auto">
      <TeamPeopleToolbar 
        teamId={teamId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <TeamPeopleGrid 
        members={filteredMembers} 
        teamId={teamId} 
      />
    </div>
  );
}
