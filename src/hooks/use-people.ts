import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teamApi } from "@/services/api/team";

export function usePeople(teamId: string) {
  return useQuery({
    queryKey: ["teams", teamId],
    queryFn: () => teamApi.getTeamDetails(teamId),
    select: (team) => team.members || [],
  });
}

export function useGenerateInviteLink() {
  return useMutation({
    mutationFn: (teamId: string) => teamApi.generateInviteLink(teamId),
  });
}

export function useInviteDetails(token: string) {
  return useQuery({
    queryKey: ["invite", token],
    queryFn: () => teamApi.getInviteDetails(token),
    retry: 0,
  });
}

export function useAcceptInviteLink() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (token: string) => teamApi.acceptInvite(token),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
      queryClient.invalidateQueries({ queryKey: ["people", data.teamId] });
      queryClient.invalidateQueries({ queryKey: ["teams", data.teamId] });
    },
  });
}

export function useRemoveMember(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (memberId: string) => teamApi.removeMember(teamId, memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["people", teamId] });
      queryClient.invalidateQueries({ queryKey: ["teams", teamId] });
    },
  });
}

export function useUpdateMemberRole(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ memberId, role }: { memberId: string; role: "ADMIN" | "MEMBER" | "OWNER" | "VIEWER" }) => 
      teamApi.updateMemberRole(teamId, memberId, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["people", teamId] });
      queryClient.invalidateQueries({ queryKey: ["teams", teamId] });
    },
  });
}
