import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPeople, inviteMember, removeMember, updateRole } from "@/services/mock/people";
import { Role } from "@/types";

export function usePeople(teamId: string) {
  return useQuery({
    queryKey: ["people", teamId],
    queryFn: () => fetchPeople(teamId),
  });
}

export function useInviteMember() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inviteMember,
    onSuccess: (_, teamId) => {
      queryClient.invalidateQueries({ queryKey: ["people", teamId] });
    },
  });
}

export function useRemoveMember(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["people", teamId] });
    },
  });
}

export function useUpdateMemberRole(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["people", teamId] });
    },
  });
}
