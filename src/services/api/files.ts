import { apiClient } from "./client";

export interface TeamFile {
  id: string;
  teamId: string;
  name: string;
  type: string;
  size: number;
  url: string;
  ownerId: string;
  uploadedAt: string;
  addedToKnowledgeBase: boolean;
  owner?: {
    id: string;
    name: string;
    profileImage: string | null;
  };
}

export const filesApi = {
  getFiles: async (teamId: string): Promise<TeamFile[]> => {
    const { data } = await apiClient.get<{ data: TeamFile[] }>(`/teams/${teamId}/files`);
    return data.data;
  },

  uploadFile: async (
    teamId: string,
    payload: { name: string; type: string; size: number; url: string }
  ): Promise<TeamFile> => {
    const { data } = await apiClient.post<{ data: TeamFile }>(`/teams/${teamId}/files`, payload);
    return data.data;
  },

  deleteFile: async (teamId: string, fileId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}/files/${fileId}`);
  },

  toggleKnowledgeBase: async (teamId: string, fileId: string): Promise<TeamFile> => {
    const { data } = await apiClient.patch<{ data: TeamFile }>(`/teams/${teamId}/files/${fileId}/knowledge-base`);
    return data.data;
  },
};
