import { usePeople } from "@/hooks/use-people";
import { useAuth } from "@/hooks/use-auth";
import { Role } from "@/types";

/**
 * Returns the current user's role in a team and convenience permission flags.
 * Safe to call from multiple components simultaneously — React Query caches
 * the underlying request so there is no extra network traffic.
 */
export function useTeamRole(teamId: string) {
  const { data: members } = usePeople(teamId);
  const { user: currentUser } = useAuth();

  const membership = members?.find((m) => m.userId === currentUser?.id);
  const role = membership?.role as Role | undefined;

  const isOwner   = role === "OWNER";
  const isAdmin   = role === "ADMIN";
  const isMember  = role === "MEMBER";
  const isViewer  = role === "VIEWER";

  /** Can generate invite links / manage members */
  const canInvite          = isOwner || isAdmin;
  /** Can access team settings */
  const canManageSettings  = isOwner || isAdmin;
  /** Can delete the team */
  const canDeleteTeam      = isOwner;

  return {
    role,
    isOwner,
    isAdmin,
    isMember,
    isViewer,
    canInvite,
    canManageSettings,
    canDeleteTeam,
  };
}
