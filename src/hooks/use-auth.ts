import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/services/api/auth";

export function useAuth() {
  const queryClient = useQueryClient();

  // Query to get the current logged-in user
  const userQuery = useQuery({
    queryKey: ["authUser"],
    queryFn: authApi.me,
    retry: 0, // Don't retry if 401
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Login Mutation
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Set the user data in the query cache immediately
      queryClient.setQueryData(["authUser"], data);
    },
  });

  // Register Mutation
  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      // If backend logs in upon registration, update cache.
      // If backend requires login after registration, this might change.
      // Currently, backend does NOT log in after registration (no token sent),
      // but let's see. If the user needs to login after register, we don't set cache.
    },
  });

  // Logout Mutation
  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      // Clear the user from cache
      queryClient.setQueryData(["authUser"], null);
      queryClient.removeQueries({ queryKey: ["authUser"] });
    },
  });

  return {
    user: userQuery.data,
    isLoading: userQuery.isLoading,
    isError: userQuery.isError,
    error: userQuery.error,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
  };
}
