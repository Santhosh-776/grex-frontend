import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/services/api/dashboard";
import { fetchRecentActivity } from "@/services/mock/dashboard";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: dashboardApi.getOverview,
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ["dashboard", "activity"],
    queryFn: fetchRecentActivity,
  });
}