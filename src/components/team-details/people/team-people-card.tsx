import { useState, useRef, useEffect } from "react";
import { TeamMember, Role } from "@/types";
import { useRemoveMember, useUpdateMemberRole } from "@/hooks/use-people";
import { Button } from "@/components/ui/button";

interface TeamPeopleCardProps {
  member: TeamMember;
  teamId: string;
}

export function TeamPeopleCard({ member, teamId }: TeamPeopleCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const removeMutation = useRemoveMember(teamId);
  const updateRoleMutation = useUpdateMemberRole(teamId);

  // Close menu on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const handleRemove = () => {
    if (window.confirm(`Are you sure you want to remove ${member.user?.name} from the team?`)) {
      removeMutation.mutate(member.id);
    }
    setIsMenuOpen(false);
  };

  const handleRoleChange = (role: Role) => {
    updateRoleMutation.mutate({ memberId: member.id, role });
    setIsMenuOpen(false);
  };

  const roleStyles: Record<Role, string> = {
    [Role.ADMIN]: "bg-secondary-container text-on-secondary-container",
    [Role.MEMBER]: "bg-surface-container text-on-surface-variant",
    [Role.VIEWER]: "bg-surface-container text-on-surface-variant",
    [Role.OWNER]: "bg-primary-container text-primary-fixed",
  };

  const roleIcons: Record<Role, string | null> = {
    [Role.ADMIN]: "admin_panel_settings",
    [Role.MEMBER]: null,
    [Role.VIEWER]: "visibility",
    [Role.OWNER]: "stars",
  };

  const user = member.user;
  if (!user) return null;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-level-1 hover:shadow-level-2 transition-shadow group relative overflow-visible flex flex-col h-full">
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
          {/* Note: User requested no online status dots, so they are omitted here */}
        </div>
        
        <div className="relative" ref={menuRef}>
          <Button variant="unstyled" size="none" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-outline hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined">more_vert</span>
          </Button>
          
          {isMenuOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-level-2 py-1 z-10 flex flex-col text-body-sm font-body-sm">
              <div className="px-3 py-1 text-xs text-on-surface-variant font-bold uppercase tracking-wider">Change Role</div>
              <Button variant="unstyled" size="none" onClick={() => handleRoleChange(Role.ADMIN)} className="px-4 py-2 text-left hover:bg-surface-container-low text-on-surface transition-colors">Make Admin</Button>
              <Button variant="unstyled" size="none" onClick={() => handleRoleChange(Role.MEMBER)} className="px-4 py-2 text-left hover:bg-surface-container-low text-on-surface transition-colors">Make Member</Button>
              <Button variant="unstyled" size="none" onClick={() => handleRoleChange(Role.VIEWER)} className="px-4 py-2 text-left hover:bg-surface-container-low text-on-surface transition-colors">Make Viewer</Button>
              <div className="h-px bg-outline-variant my-1"></div>
              <Button variant="unstyled" size="none" onClick={handleRemove} className="px-4 py-2 text-left hover:bg-error-container text-error transition-colors flex items-center justify-between">
                Remove <span className="material-symbols-outlined text-[16px]">person_remove</span>
              </Button>
            </div>
          )}
        </div>
      </div>
      
      <div className="mb-2">
        <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">{user.name}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{user.jobTitle || "Member"}</p>
      </div>
      
      <div className="mt-auto pt-4 flex items-center justify-between">
        <span className={`${roleStyles[member.role]} px-2 py-1 rounded-full font-label-sm text-label-sm inline-flex items-center gap-1`}>
          {roleIcons[member.role] && (
            <span className="material-symbols-outlined text-[14px]">
              {roleIcons[member.role]}
            </span>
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
