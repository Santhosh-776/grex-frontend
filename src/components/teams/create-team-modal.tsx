"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCreateTeam } from "@/hooks/use-teams";
import { Button } from "@/components/ui/button";

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateTeamModal({ isOpen, onClose }: CreateTeamModalProps) {
  const [isPrivate, setIsPrivate] = useState(true);
  const [teamName, setTeamName] = useState("");
  const [description, setDescription] = useState("");
  
  const createTeamMutation = useCreateTeam();

  const handleCreate = () => {
    if (!teamName.trim()) return;
    createTeamMutation.mutate(
      { name: teamName, description },
      {
        onSuccess: () => {
          setTeamName("");
          setDescription("");
          setIsPrivate(true);
          onClose();
        },
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-primary-container/20 backdrop-blur-[8px]"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-[0_4px_24px_rgba(26,48,43,0.08)] border border-surface-variant flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10">
        
        {/* Header */}
        <div className="px-md py-sm border-b border-surface-variant flex items-center justify-between bg-surface-bright">
          <h2 className="font-headline-md text-headline-md text-on-surface">Create New Team</h2>
          <Button variant="unstyled" size="none" 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-full hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <span className="material-symbols-outlined">close</span>
          </Button>
        </div>

        {/* Body */}
        <div className="p-md space-y-md overflow-y-auto max-h-[70vh]">
          {/* Team Name */}
          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface block" htmlFor="team-name">
              Team Name <span className="text-error">*</span>
            </label>
            <input 
              id="team-name" 
              type="text" 
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. Product Design, Q3 Marketing"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-sm text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow" 
            />
          </div>

          {/* Description */}
          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface block" htmlFor="team-desc">
              Description
            </label>
            <textarea 
              id="team-desc" 
              rows={3} 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this team working on?"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-sm text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow resize-none"
            />
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between p-sm bg-surface-container rounded-lg border border-surface-variant">
            <div className="flex flex-col">
              <span className="font-label-md text-label-md text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  {isPrivate ? "lock" : "public"}
                </span>
                {isPrivate ? "Private Team" : "Public Team"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {isPrivate 
                  ? "Only invited members can view or join this team." 
                  : "Anyone in the organization can view and join."}
              </span>
            </div>
            
            {/* Tailwind Custom Toggle */}
            <Button variant="unstyled" size="none" 
              type="button"
              onClick={() => setIsPrivate(!isPrivate)}
              className={cn(
                "relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                isPrivate ? "bg-[#1a302b]" : "bg-gray-300"
              )}
            >
              <span 
                className={cn(
                  "inline-block h-5 w-5 transform rounded-full bg-white transition-transform border-2 border-transparent",
                  isPrivate ? "translate-x-[1.5rem]" : "translate-x-0.5"
                )} 
              />
            </Button>
          </div>

          {/* Invite Members */}
          <div className="space-y-sm pt-sm border-t border-surface-variant">
            <label className="font-label-md text-label-md text-on-surface block" htmlFor="invite-search">
              Invite Members
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
              <input 
                id="invite-search" 
                type="text" 
                placeholder="Search by name or email address..."
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-sm py-sm text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow" 
              />
            </div>
            
            {/* Suggested Members */}
            <div className="flex flex-wrap gap-2 mt-2">
              <Button variant="unstyled" size="none" type="button" className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-variant border border-surface-variant rounded-full py-1 px-3 transition-colors group">
                <img alt="Alex Chen" className="w-6 h-6 rounded-full" src="https://i.pravatar.cc/150?img=11" />
                <span className="font-label-sm text-label-sm text-on-surface group-hover:text-primary">Alex Chen</span>
                <span className="material-symbols-outlined text-[16px] text-outline group-hover:text-primary">add</span>
              </Button>
              <Button variant="unstyled" size="none" type="button" className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-variant border border-surface-variant rounded-full py-1 px-3 transition-colors group">
                <img alt="Maria Garcia" className="w-6 h-6 rounded-full" src="https://i.pravatar.cc/150?img=5" />
                <span className="font-label-sm text-label-sm text-on-surface group-hover:text-primary">Maria Garcia</span>
                <span className="material-symbols-outlined text-[16px] text-outline group-hover:text-primary">add</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-md py-sm border-t border-surface-variant bg-surface-container-low flex justify-end gap-sm">
          <Button variant="unstyled" size="none" 
            onClick={onClose}
            disabled={createTeamMutation.isPending}
            className="px-4 py-2 rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-surface-variant transition-colors focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          >
            Cancel
          </Button>
          <Button variant="unstyled" size="none" 
            onClick={handleCreate}
            disabled={!teamName.trim() || createTeamMutation.isPending}
            className="px-4 py-2 rounded-lg font-label-md text-label-md bg-primary text-on-primary hover:bg-on-tertiary-fixed-variant transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            {createTeamMutation.isPending ? "Creating..." : "Create Team"}
            {!createTeamMutation.isPending && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
          </Button>
        </div>

      </div>
    </div>
  );
}
