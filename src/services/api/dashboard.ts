import { apiClient } from "./client";

export interface DashboardOverviewResponse {
  activeTeamsCount: number;
  recentTeams: {
    id: string;
    name: string;
  }[];
  tasksDueToday: {
    id: string;
    title: string;
    teamName: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
  }[];
}

export const dashboardApi = {
  getOverview: async (): Promise<DashboardOverviewResponse> => {
    const { data } = await apiClient.get<{ data: DashboardOverviewResponse }>("/dashboard/overview");
    return data.data; // Our backend wraps responses in { data: ... } via sendResponse
  },
};
