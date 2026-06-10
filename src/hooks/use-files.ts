import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchFiles, uploadFile, deleteFile, shareFile } from "@/services/mock/files";

export function useFiles(teamId: string) {
  return useQuery({
    queryKey: ["files", teamId],
    queryFn: () => fetchFiles(teamId),
  });
}

export function useUploadFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadFile,
    onSuccess: (_, variables) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["files", variables.teamId] });
    },
  });
}

export function useDeleteFile(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["files", teamId] });
    },
  });
}

export function useShareFile() {
  return useMutation({
    mutationFn: shareFile,
  });
}
