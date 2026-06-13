"use client";

import { cn } from "@/lib/utils";
import { useTeamRole } from "@/hooks/use-team-role";

interface TeamTabsProps {
  teamId: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const ALL_TABS = ["Overview", "Tasks", "Files", "People", "Settings"];

export function TeamTabs({ teamId, activeTab, onTabChange }: TeamTabsProps) {
  const { canManageSettings } = useTeamRole(teamId);

  // Hide Settings tab for members who can't manage settings
  const tabs = ALL_TABS.filter(tab => tab !== "Settings" || canManageSettings);

  return (
    <div className="flex border-b border-outline-variant mb-lg gap-lg overflow-x-auto no-scrollbar">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={cn(
              "pb-3 border-b-2 font-label-md text-label-md px-2 transition-colors whitespace-nowrap cursor-pointer",
              isActive
                ? "border-primary text-primary"
                : "border-transparent text-on-surface-variant hover:text-primary"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
