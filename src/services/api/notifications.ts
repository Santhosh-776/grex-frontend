import { apiClient } from "./client";
import { Notification, NotificationType } from "../mock/notifications";

export interface BackendNotification {
  id: string;
  userId: string;
  type: "MEETING_REMINDER" | "MEETING_UPDATE" | "TASK_DUE" | "TASK_ASSIGNED" | "MENTION" | "NEW_MESSAGE";
  content: string;
  isRead: boolean;
  createdAt: string;
  task?: {
    id: string;
    title: string;
  };
  meeting?: {
    id: string;
    title: string;
  };
  message?: {
    id: string;
    content: string;
    channelId: string;
    channel?: {
      name: string;
      teamId: string;
    };
    sender?: {
      name: string;
      profileImage?: string;
    };
  };
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  return `${diffDays}d ago`;
}

export function mapNotificationFromBackend(beNotification: BackendNotification): Notification {
  let type: NotificationType = "comment";
  let titleHTML = beNotification.content;
  let subtitle = "";
  let avatarUrl: string | undefined = undefined;
  let icon: string | undefined = undefined;
  let iconColorClass: string | undefined = undefined;

  switch (beNotification.type) {
    case "MENTION":
      type = "mention";
      const senderName = beNotification.message?.sender?.name || "Someone";
      const channelName = beNotification.message?.channel?.name || "channel";
      titleHTML = `<span class="font-semibold text-primary">${senderName}</span> mentioned you in <span class="font-semibold text-primary">#${channelName}</span>`;
      subtitle = beNotification.message?.content || "";
      avatarUrl = beNotification.message?.sender?.profileImage || undefined;
      break;

    case "TASK_ASSIGNED":
    case "TASK_DUE":
      type = "task";
      titleHTML = beNotification.content;
      subtitle = beNotification.task?.title ? `Task: ${beNotification.task.title}` : "";
      icon = beNotification.type === "TASK_ASSIGNED" ? "assignment_ind" : "alarm";
      iconColorClass = "bg-secondary-container text-on-secondary-container";
      break;

    case "MEETING_REMINDER":
    case "MEETING_UPDATE":
      type = "meeting";
      titleHTML = beNotification.content;
      subtitle = beNotification.meeting?.title ? `Meeting: ${beNotification.meeting.title}` : "";
      icon = "event";
      iconColorClass = "bg-surface-container-highest text-on-surface-variant";
      break;

    default:
      type = "comment";
      titleHTML = beNotification.content;
      break;
  }

  return {
    id: beNotification.id,
    type,
    isRead: beNotification.isRead,
    timeAgo: formatTimeAgo(beNotification.createdAt),
    titleHTML,
    subtitle,
    avatarUrl,
    icon,
    iconColorClass,
  };
}

export const notificationsApi = {
  getNotifications: async (): Promise<Notification[]> => {
    const { data } = await apiClient.get<{ data: { data: BackendNotification[] } }>("/notifications");
    return data.data.data.map(mapNotificationFromBackend);
  },

  markAllAsRead: async (): Promise<void> => {
    await apiClient.patch("/notifications/read-all");
  },

  markAsRead: async (notificationId: string): Promise<void> => {
    await apiClient.patch("/notifications/read", { notificationIds: [notificationId] });
  },
};
