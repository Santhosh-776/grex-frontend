"use client";

import { useState, useRef, useEffect } from "react";
import { TeamMember } from "@/types";
import { useRemoveMember, useUpdateMemberRole } from "@/hooks/use-people";
import { useTeamRole } from "@/hooks/use-team-role";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

type Role = "ADMIN" | "MEMBER" | "OWNER" | "VIEWER";

interface TeamPeopleCardProps {
  member: TeamMember;
  teamId: string;
}

const ROLE_STYLES: Record<Role, string> = {
  ADMIN:  "bg-secondary-container text-on-secondary-container",
  MEMBER: "bg-surface-container text-on-surface-variant",
  VIEWER: "bg-surface-container text-on-surface-variant",
  OWNER:  "bg-primary-container text-primary-fixed",
};

const ROLE_ICONS: Record<Role, string | null> = {
  ADMIN:  "admin_panel_settings",
  MEMBER: null,
  VIEWER: "visibility",
  OWNER:  "stars",
};

export function TeamPeopleCard({ member, teamId }: TeamPeopleCardProps) {
  const [isMenuOpen, setIsMenuOpen]           = useState(false);
  const [showConfirmRemove, setShowConfirmRemove] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const { user: currentUser }            = useAuth();
  const { canInvite: canManage, isOwner } = useTeamRole(teamId);
  const removeMutation                   = useRemoveMember(teamId);
  const updateRoleMutation               = useUpdateMemberRole(teamId);

  const isSelf      = member.userId === currentUser?.id;
  const isTargetOwner = member.role === "OWNER";
  // Admins can't touch other admins/owners unless they are owner
  const canActOnMember = canManage && !isSelf && (!isTargetOwner || isOwner);

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase();

  const handleRoleChange = (role: Role) => {
    updateRoleMutation.mutate({ memberId: member.id, role });
    setIsMenuOpen(false);
  };

  const handleRemoveConfirm = () => {
    removeMutation.mutate(member.id);
    setShowConfirmRemove(false);
    setIsMenuOpen(false);
  };

  const user = member.user;
  if (!user) return null;

  const isPending = removeMutation.isPending || updateRoleMutation.isPending;

  return (
    <div className={`bg-surface-container-lowest border rounded-lg p-6 shadow-level-1 hover:shadow-level-2 transition-all group relative overflow-visible flex flex-col h-full ${isPending ? "opacity-60 pointer-events-none" : "border-outline-variant"}`}>
      {/* Loading overlay */}
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-surface-container-lowest/60 rounded-lg">
          <span className="material-symbols-outlined text-primary animate-spin text-[28px]">progress_activity</span>
        </div>
      )}

      {/* Error toast */}
      {(removeMutation.isError || updateRoleMutation.isError) && (
        <div className="absolute top-2 left-2 right-2 z-20 bg-error-container text-on-error-container text-xs font-label-sm px-3 py-2 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <span className="material-symbols-outlined text-[14px]">error</span>
          {(removeMutation.error as any)?.response?.data?.message ||
            (updateRoleMutation.error as any)?.response?.data?.message ||
            "Action failed. Please try again."}
        </div>
      )}

      {/* Remove Confirmation Overlay */}
      {showConfirmRemove && (
        <div className="absolute inset-0 z-20 bg-surface-container-lowest/95 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center gap-4 p-4 border border-error/30">
          <span className="material-symbols-outlined text-error text-[36px]">person_remove</span>
          <p className="text-center font-body-sm text-on-surface">
            Remove <span className="font-semibold">{user.name}</span> from this team?
          </p>
          <div className="flex gap-2 w-full">
            <Button
              variant="unstyled"
              size="none"
              onClick={() => setShowConfirmRemove(false)}
              className="flex-1 py-2 rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-low transition-colors font-label-md"
            >
              Cancel
            </Button>
            <Button
              variant="unstyled"
              size="none"
              onClick={handleRemoveConfirm}
              className="flex-1 py-2 rounded-lg bg-error text-on-error hover:bg-error/90 transition-colors font-label-md"
            >
              Remove
            </Button>
          </div>
        </div>
      )}

      {/* Card Top: Avatar + Actions */}
      <div className="flex justify-between items-start mb-4">
        <div className="relative">
          {user.profileImage ? (
            <img
              src={user.profileImage}
              alt={user.name}
              className="w-16 h-16 rounded-full border-2 border-surface-container-lowest shadow-sm object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full border-2 border-surface-container-lowest shadow-sm bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-headline-md text-headline-md">
              {getInitials(user.name)}
            </div>
          )}
          {isSelf && (
            <span className="absolute -bottom-1 -right-1 bg-primary text-on-primary text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
              You
            </span>
          )}
        </div>

        {/* Actions menu — only for admins/owners acting on other members */}
        {canActOnMember && (
          <div className="relative" ref={menuRef}>
            <Button
              variant="unstyled"
              size="none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-outline hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined">more_vert</span>
            </Button>

            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-level-2 py-1 z-10 flex flex-col text-body-sm font-body-sm animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1.5 text-xs text-on-surface-variant font-bold uppercase tracking-wider">
                  Change Role
                </div>

                {(["ADMIN", "MEMBER", "VIEWER"] as Role[])
                  .filter(r => r !== member.role)
                  .map(role => (
                    <Button
                      key={role}
                      variant="unstyled"
                      size="none"
                      onClick={() => handleRoleChange(role)}
                      className="px-4 py-2 text-left hover:bg-surface-container-low text-on-surface transition-colors flex items-center gap-2"
                    >
                      {ROLE_ICONS[role] && (
                        <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                          {ROLE_ICONS[role]}
                        </span>
                      )}
                      Make {role.charAt(0) + role.slice(1).toLowerCase()}
                    </Button>
                  ))
                }

                {isOwner && member.role !== "OWNER" && (
                  <Button
                    variant="unstyled"
                    size="none"
                    onClick={() => handleRoleChange("OWNER")}
                    className="px-4 py-2 text-left hover:bg-surface-container-low text-on-surface transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px] text-primary">stars</span>
                    Make Owner
                  </Button>
                )}

                <div className="h-px bg-outline-variant my-1" />

                <Button
                  variant="unstyled"
                  size="none"
                  onClick={() => { setShowConfirmRemove(true); setIsMenuOpen(false); }}
                  className="px-4 py-2 text-left hover:bg-error-container text-error transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[16px]">person_remove</span>
                  Remove from team
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Name + Job title */}
      <div className="mb-2">
        <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">{user.name}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{user.jobTitle || "Team Member"}</p>
      </div>

      {/* Role badge + email */}
      <div className="mt-auto pt-4 flex items-center justify-between">
        <span className={`${ROLE_STYLES[member.role]} px-2 py-1 rounded-full font-label-sm text-label-sm inline-flex items-center gap-1`}>
          {ROLE_ICONS[member.role] && (
            <span className="material-symbols-outlined text-[14px]">{ROLE_ICONS[member.role]}</span>
          )}
          {member.role.charAt(0) + member.role.slice(1).toLowerCase()}
        </span>
        <a
          href={`mailto:${user.email}`}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 font-body-sm text-body-sm p-1 rounded-full hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">mail</span>
        </a>
      </div>
    </div>
  );
}
