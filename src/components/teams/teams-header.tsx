"use client";
import { Button } from "@/components/ui/button";

interface TeamsHeaderProps {
  onCreateTeamClick: () => void;
}

export function TeamsHeader({ onCreateTeamClick }: TeamsHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
      <div>
        <h2 className="font-display-lg text-display-lg text-primary tracking-tight">
          All Teams
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">
          Manage and join working groups across your organization.
        </p>
      </div>
      <Button variant="unstyled" size="none" 
        onClick={onCreateTeamClick}
        className="bg-primary hover:bg-on-primary-fixed-variant text-on-primary font-label-md text-label-md px-6 py-3 rounded-lg shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] hover:shadow-[0_4px_12px_-2px_rgba(26,48,43,0.08)] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
      >
        <span className="material-symbols-outlined text-[18px]">add_circle</span>
        Create New Team
      </Button>
    </div>
  );
}
