import { TaskStatus, MeetingStatus, NotificationType } from "@/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface DashboardStats {
  activeTasks: number;
  completedTasksThisWeek: number;
  upcomingMeetings: number;
  unreadNotifications: number;
}

export interface ActivityItem {
  id: string;
  type: "TASK" | "MEETING" | "TEAM";
  title: string;
  description: string;
  timestamp: string;
  user: {
    name: string;
    avatarUrl: string;
  };
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  await delay(600);
  return {
    activeTasks: 14,
    completedTasksThisWeek: 28,
    upcomingMeetings: 3,
    unreadNotifications: 5,
  };
}

export async function fetchRecentActivity(): Promise<ActivityItem[]> {
  await delay(800);
  return [
    {
      id: "a1",
      type: "TASK",
      title: "Completed Task",
      description: "Finalize Q3 Marketing Strategy",
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
      user: {
        name: "Alex Chen",
        avatarUrl: "https://i.pravatar.cc/150?img=11",
      },
    },
    {
      id: "a2",
      type: "MEETING",
      title: "Scheduled Meeting",
      description: "Design System Sync",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      user: {
        name: "Maria Garcia",
        avatarUrl: "https://i.pravatar.cc/150?img=5",
      },
    },
    {
      id: "a3",
      type: "TEAM",
      title: "Joined Team",
      description: "Frontend Platform",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
      user: {
        name: "You",
        avatarUrl: "https://i.pravatar.cc/150?img=3",
      },
    },
  ];
}
