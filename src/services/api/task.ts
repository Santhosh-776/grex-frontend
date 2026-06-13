import { apiClient } from "./client";
import { Task, TaskStatus, TaskPriority } from "@/types";

const statusMapFEtoBE = {
  todo: "TODO",
  in_progress: "IN_PROGRESS",
  review: "REVIEW",
  done: "DONE",
} as const;

const statusMapBEtoFE = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  REVIEW: "review",
  DONE: "done",
} as const;

const priorityMapFEtoBE = {
  High: "HIGH",
  Med: "MEDIUM",
  Low: "LOW",
} as const;

const priorityMapBEtoFE = {
  HIGH: "High",
  MEDIUM: "Med",
  LOW: "Low",
} as const;

export interface CreateTaskPayload {
  title: string;
  description?: string | null;
  dueDate: string;
  userId: string;
  priority: TaskPriority;
  status?: TaskStatus;
}

function formatTaskDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return "Today";
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function mapTaskFromBackend(beTask: any): Task {
  const initials = beTask.assignedTo?.name
    ? beTask.assignedTo.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return {
    id: beTask.id,
    teamId: beTask.teamId,
    title: beTask.title,
    description: beTask.description,
    dueDate: beTask.dueDate,
    userId: beTask.userId,
    status: statusMapBEtoFE[beTask.status as keyof typeof statusMapBEtoFE] || "todo",
    priority: priorityMapBEtoFE[beTask.priority as keyof typeof priorityMapBEtoFE] || "Med",
    date: formatTaskDate(beTask.dueDate),
    assignee: beTask.assignedTo
      ? {
          initials,
          avatarUrl: beTask.assignedTo.profileImage || undefined,
        }
      : undefined,
    assignedTo: beTask.assignedTo,
    team: beTask.team,
  };
}

export const taskApi = {
  getTasks: async (teamId: string): Promise<Task[]> => {
    const { data } = await apiClient.get<{ data: any[] }>(`/teams/${teamId}/tasks`);
    return data.data.map(mapTaskFromBackend);
  },

  createTask: async (teamId: string, payload: CreateTaskPayload): Promise<Task> => {
    const backendPayload = {
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate,
      userId: payload.userId,
      priority: priorityMapFEtoBE[payload.priority],
      status: payload.status ? statusMapFEtoBE[payload.status] : "TODO",
    };
    const { data } = await apiClient.post<{ data: any }>(`/teams/${teamId}/tasks`, backendPayload);
    return mapTaskFromBackend(data.data);
  },

  updateTask: async (teamId: string, taskId: string, payload: Partial<CreateTaskPayload>): Promise<Task> => {
    const backendPayload = {
      ...(payload.title && { title: payload.title }),
      ...(payload.description !== undefined && { description: payload.description }),
      ...(payload.dueDate && { dueDate: payload.dueDate }),
      ...(payload.userId && { userId: payload.userId }),
      ...(payload.priority && { priority: priorityMapFEtoBE[payload.priority] }),
      ...(payload.status && { status: statusMapFEtoBE[payload.status] }),
    };
    const { data } = await apiClient.patch<{ data: any }>(`/teams/${teamId}/tasks/${taskId}`, backendPayload);
    return mapTaskFromBackend(data.data);
  },

  updateTaskStatus: async (teamId: string, taskId: string, status: TaskStatus): Promise<Task> => {
    const { data } = await apiClient.patch<{ data: any }>(`/teams/${teamId}/tasks/${taskId}/status`, {
      status: statusMapFEtoBE[status],
    });
    return mapTaskFromBackend(data.data);
  },

  deleteTask: async (teamId: string, taskId: string): Promise<void> => {
    await apiClient.delete(`/teams/${teamId}/tasks/${taskId}`);
  },
};
