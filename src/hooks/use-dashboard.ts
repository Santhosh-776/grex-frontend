import { useQuery } from "@tanstack/react-query";
import { fetchDashboardStats, fetchRecentActivity } from "@/services/mock/dashboard";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: fetchDashboardStats,
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ["dashboard", "activity"],
    queryFn: fetchRecentActivity,
  });
}
