"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TeamMember } from "@/types";
import { useTeamRole } from "@/hooks/use-team-role";

interface TeamMembersProps {
  teamId: string;
  totalCount: number;
  members: TeamMember[];
  onViewAll?: () => void;
  onInvite?: () => void;
}

export function TeamMembers({ teamId, totalCount, members, onViewAll, onInvite }: TeamMembersProps) {
  const { canInvite } = useTeamRole(teamId);
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] h-full flex flex-col">
      <div className="flex items-center justify-between mb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Team Members</h3>
        <div className="flex items-center gap-2">
          <span className="bg-surface-container px-2 py-1 rounded text-on-surface font-label-sm">
            {totalCount}
          </span>
          <Button variant="unstyled" size="none" 
            onClick={onViewAll}
            className="text-secondary font-label-md hover:underline transition-colors cursor-pointer"
          >
            View All
          </Button>
        </div>
      </div>
      
      <div className="space-y-sm flex-1">
        {members.map(member => {
          const name = member.user?.name || "Unknown User";
          const initials = name.substring(0, 2).toUpperCase();
          const avatarUrl = member.user?.profileImage;

          return (
            <div 
              key={member.id}
              className="flex items-center gap-md p-2 hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer border border-transparent hover:border-outline-variant/50"
            >
              {avatarUrl ? (
                <div 
                  className="w-10 h-10 shrink-0 rounded-full bg-surface-variant border border-outline-variant bg-cover bg-center"
                  style={{ backgroundImage: `url('${avatarUrl}')` }}
                ></div>
              ) : (
                <div className={cn(
                  "w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-label-md border border-outline-variant bg-primary-container text-on-primary-container"
                )}>
                  {initials}
                </div>
              )}
              <div className="truncate">
                <p className="font-label-md text-label-md text-on-surface truncate">{name}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{member.role}</p>
              </div>
            </div>
          );
        })}
      </div>
      
      {canInvite && (
        <Button
          variant="unstyled"
          size="none"
          onClick={onInvite}
          className="w-full mt-md py-2 border border-outline-variant border-dashed rounded-lg text-secondary font-label-md hover:bg-surface-container-low transition-colors flex items-center justify-center gap-xs"
        >
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          Invite Member
        </Button>
      )}
    </div>
  );
}
