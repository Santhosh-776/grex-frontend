"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface TeamCardProps {
  icon: string;
  isPrivate: boolean;
  title: string;
  description: string;
  members: { id: string; avatarUrl: string }[];
  totalMembersCount: number;
  activeTasks: number;
  actionText: string;
  actionIcon: string;
  href?: string;
}

export function TeamCard({
  icon,
  isPrivate,
  title,
  description,
  members,
  totalMembersCount,
  activeTasks,
  actionText,
  actionIcon,
  href = "#",
}: TeamCardProps) {
  // Show up to 3 avatars, plus a +X bubble if there are more
  const displayMembers = members.slice(0, 3);
  const remainingCount = totalMembersCount - displayMembers.length;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] hover:shadow-[0_4px_12px_-2px_rgba(26,48,43,0.08)] transition-shadow flex flex-col h-full group relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-surface-tint opacity-50"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[24px]">{icon}</span>
        </div>
        <div className="flex items-center gap-2">
          {isPrivate && (
            <div className="px-2 py-1 rounded-md bg-secondary/15 text-primary font-label-sm text-label-sm">
              Private
            </div>
          )}
          <Button variant="unstyled" size="none" className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-md hover:bg-surface-container-low">
            <span className="material-symbols-outlined text-[20px]">more_vert</span>
          </Button>
        </div>
      </div>
      
      <h3 className="font-headline-md text-headline-md text-primary mb-1">
        {title}
      </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mb-6 flex-1">
        {description}
      </p>
      
      <div className="mt-auto pt-4 border-t border-outline-variant/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex -space-x-2">
            {displayMembers.map((member, index) => (
              <img
                key={member.id}
                alt="Avatar"
                className="w-8 h-8 rounded-full border-2 border-surface-container-lowest relative"
                style={{ zIndex: 30 - index * 10 }}
                src={member.avatarUrl}
              />
            ))}
            {remainingCount > 0 && (
              <div 
                className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant relative"
                style={{ zIndex: 0 }}
              >
                +{remainingCount}
              </div>
            )}
          </div>
          <div className="flex items-center text-on-surface-variant gap-1 font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[16px]">task_alt</span>
            {activeTasks} Active
          </div>
        </div>
        
        <Link 
          href={href}
          className={cn(
            "w-full py-2 px-4 rounded-lg font-label-md text-label-md transition-colors flex items-center justify-center gap-2 group-hover:bg-surface-container-low",
            actionText === "Join Team" 
              ? "bg-surface text-on-surface border border-outline-variant hover:border-primary hover:text-primary"
              : "border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
          )}
        >
          {actionText}
          <span className="material-symbols-outlined text-[16px] opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">
            {actionIcon}
          </span>
        </Link>
      </div>
    </div>
  );
}
