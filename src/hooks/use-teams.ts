import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTeams, createTeam, fetchTeamDetails } from "@/services/mock/teams";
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
