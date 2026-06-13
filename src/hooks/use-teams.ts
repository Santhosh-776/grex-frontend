import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teamApi } from "@/services/api/team";
import { Team, CreateTeamPayload } from "@/types";

export function useTeams() {
  return useQuery({
    queryKey: ["teams"],
    queryFn: teamApi.getTeams,
  });
}

export function useTeamDetails(teamId: string) {
  return useQuery({
    queryKey: ["teams", teamId],
    queryFn: () => teamApi.getTeamDetails(teamId),
  });
}

export function useCreateTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTeam: CreateTeamPayload) => teamApi.createTeam(newTeam),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      // Invalidate dashboard to update team counts and active teams list
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}

export function useUpdateTeam(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<CreateTeamPayload>) => teamApi.updateTeam(teamId, data),
    onSuccess: () => {
      // Invalidate the specific team's details query to instantly refresh UI
      queryClient.invalidateQueries({ queryKey: ["teams", teamId] });
      queryClient.invalidateQueries({ queryKey: ["teams"] }); // update list too
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}

export function useDeleteTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (teamId: string) => teamApi.deleteTeam(teamId),
    onSuccess: () => {
      // Invalidate and refetch teams list
      queryClient.invalidateQueries({ queryKey: ["teams"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}
