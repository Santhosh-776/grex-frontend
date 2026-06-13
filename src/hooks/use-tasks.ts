import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi, CreateTaskPayload } from "@/services/api/task";
import { Task, TaskStatus } from "@/types";

export function useTasks(teamId: string) {
  return useQuery({
    queryKey: ["tasks", teamId],
    queryFn: () => taskApi.getTasks(teamId),
  });
}

export function useCreateTask(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTaskPayload) => taskApi.createTask(teamId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", teamId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}

export function useUpdateTask(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: { taskId: string; payload: Partial<CreateTaskPayload> }) =>
      taskApi.updateTask(teamId, taskId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", teamId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}

export function useUpdateTaskStatus(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: TaskStatus }) =>
      taskApi.updateTaskStatus(teamId, taskId, status),
    onMutate: async ({ taskId, status }) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["tasks", teamId] });

      // Snapshot the previous value
      const previousTasks = queryClient.getQueryData<Task[]>(["tasks", teamId]);

      // Optimistically update to the new value
      if (previousTasks) {
        queryClient.setQueryData<Task[]>(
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

export function useDeleteTask(teamId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => taskApi.deleteTask(teamId, taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", teamId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    },
  });
}
