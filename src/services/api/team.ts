import { apiClient } from "./client";
import { Team, TeamMember, CreateTeamPayload } from "@/types";

export const teamApi = {
  getTeams: async (): Promise<Team[]> => {
    const { data } = await apiClient.get<{ data: Team[] }>("/teams");
    return data.data;
  },

  getTeamDetails: async (teamId: string): Promise<Team> => {
    const { data } = await apiClient.get<{ data: Team }>(`/teams/${teamId}`);
    return data.data;
  },

  createTeam: async (payload: CreateTeamPayload): Promise<Team> => {
    const { data } = await apiClient.post<{ data: Team }>("/teams", payload);
    return data.data;
  },

  updateTeam: async (teamId: string, payload: Partial<CreateTeamPayload>): Promise<Team> => {
    const { data } = await apiClient.patch<{ data: Team }>(`/teams/${teamId}`, payload);
    return data.data;
  },

  deleteTeam: async (teamId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}`);
  },

  generateInviteLink: async (teamId: string): Promise<{ inviteToken: string, expiresAt: string, inviteUrl: string }> => {
    const { data } = await apiClient.post<{ data: { inviteToken: string, expiresAt: string, inviteUrl: string } }>(`/teams/${teamId}/invite`);
    return data.data;
  },

  getInviteDetails: async (token: string): Promise<{ token: string, teamId: string, team: { id: string, name: string, description: string } }> => {
    const { data } = await apiClient.get<{ data: any }>(`/teams/invite/${token}`);
    return data.data;
  },

  acceptInvite: async (token: string): Promise<{ teamId: string, role: string }> => {
    const { data } = await apiClient.post<{ data: { teamId: string, role: string } }>("/teams/invite/accept", { token });
    return data.data;
  },

  removeMember: async (teamId: string, memberId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}/members/${memberId}`);
  },

  updateMemberRole: async (teamId: string, memberId: string, role: "ADMIN" | "MEMBER" | "OWNER" | "VIEWER"): Promise<void> => {
    await apiClient.patch(`/teams/${teamId}/members/${memberId}/role`, { role });
  }
};
