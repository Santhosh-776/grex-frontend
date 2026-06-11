import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTeams, createTeam, fetchTeamDetails, updateTeam, deleteTeam } from "@/services/mock/teams";
import { Team } from "@/types";

export function useTeams() {
  return useQuery({
    queryKey: ["teams"],
    queryFn: fetchTeams,
  });
}

export function useTeamDetails(teamId: string) {
  return useQuery({
    queryKey: ["teams", teamId],
    queryFn: () => fetchTeamDetails(teamId),
  });
}

export function useCreateTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTeam: Partial<Team>) => createTeam(newTeam),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["teams"] });
    },
  });
}

export function useUpdateTeam(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Team>) => updateTeam(teamId, data),
    onSuccess: () => {
      // Invalidate the specific team's details query to instantly refresh UI
      queryClient.invalidateQueries({ queryKey: ["teams", teamId] });
      queryClient.invalidateQueries({ queryKey: ["teams"] }); // update list too
    },
  });
}

export function useDeleteTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (teamId: string) => deleteTeam(teamId),
    onSuccess: () => {
      // Invalidate and refetch teams list
      queryClient.invalidateQueries({ queryKey: ["teams"] });
    },
  });
}
