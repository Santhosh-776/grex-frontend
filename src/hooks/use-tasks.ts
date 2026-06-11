import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTasksByTeamId, updateTaskStatus, TaskStatus } from "@/services/mock/tasks";

export function useTasks(teamId: string) {
  return useQuery({
    queryKey: ["tasks", teamId],
    queryFn: () => getTasksByTeamId(teamId),
  });
}

export function useUpdateTaskStatus(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: TaskStatus }) =>
      updateTaskStatus(taskId, status),
    onMutate: async ({ taskId, status }) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["tasks", teamId] });

      // Snapshot the previous value
      const previousTasks = queryClient.getQueryData<any[]>(["tasks", teamId]);

      // Optimistically update to the new value
      if (previousTasks) {
        queryClient.setQueryData(
          ["tasks", teamId],
          previousTasks.map((task) =>
            task.id === taskId ? { ...task, status } : task
          )
        );
      }

      // Return a context object with the snapshotted value
      return { previousTasks };
    },
    onError: (err, newTodo, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks", teamId], context.previousTasks);
      }
    },
    onSettled: () => {
      // Always refetch after error or success to ensure sync
      queryClient.invalidateQueries({ queryKey: ["tasks", teamId] });
    },
  });
}
