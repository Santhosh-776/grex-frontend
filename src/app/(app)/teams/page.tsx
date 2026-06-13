"use client";

import { useState } from "react";
import { TeamsHeader } from "@/components/teams/teams-header";
import { TeamsFilter } from "@/components/teams/teams-filter";
import { TeamsGrid } from "@/components/teams/teams-grid";
import { CreateTeamModal } from "@/components/teams/create-team-modal";

export default function TeamsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <>
      <TeamsHeader onCreateTeamClick={() => setIsCreateModalOpen(true)} />
      <TeamsFilter />
      <TeamsGrid onCreateTeamClick={() => setIsCreateModalOpen(true)} />
      
      {/* Portalled/Fixed Modal */}
      <CreateTeamModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
      />
    </>
  );
}
