import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { filesApi } from "@/services/api/files";

export function useFiles(teamId: string) {
  return useQuery({
    queryKey: ["files", teamId],
    queryFn: () => filesApi.getFiles(teamId),
    enabled: !!teamId,
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ teamId, file }: { teamId: string; file: { name: string; type: string; size: number; url: string } }) =>
      filesApi.uploadFile(teamId, file),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["files", variables.teamId] });
    },
  });
}

export function useDeleteFile(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileId: string) => filesApi.deleteFile(teamId, fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files", teamId] });
    },
  });
}

export function useToggleKnowledgeBase(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (fileId: string) => filesApi.toggleKnowledgeBase(teamId, fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files", teamId] });
    },
  });
}
