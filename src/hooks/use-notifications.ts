import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getNotifications, markAllAsRead } from "@/services/mock/notifications";

export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });
}

export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAllAsRead,
    onMutate: async () => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ["notifications"] });
      const previousNotifications = queryClient.getQueryData<any[]>(["notifications"]);

      if (previousNotifications) {
        queryClient.setQueryData(
          ["notifications"],
          previousNotifications.map(n => ({ ...n, isRead: true }))
        );
      }
      return { previousNotifications };
    },
    onError: (err, newTodo, context) => {
      if (context?.previousNotifications) {
        queryClient.setQueryData(["notifications"], context.previousNotifications);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
