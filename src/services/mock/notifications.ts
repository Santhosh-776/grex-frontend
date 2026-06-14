export type NotificationType = "mention" | "task" | "meeting" | "comment";

export interface Notification {
  id: string;
  type: NotificationType;
  isRead: boolean;
  timeAgo: string;
  
  // Content
  titleHTML: string;
  subtitle: string;
  
  // Assets
  avatarUrl?: string; // for mention, comment
  icon?: string; // for task, meeting
  iconColorClass?: string; // e.g. "bg-secondary-container text-on-secondary-container"
}

// Initial mock state
let mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "mention",
    isRead: false,
    timeAgo: "2 mins ago",
    titleHTML: `<span class="font-semibold text-primary">Mark</span> mentioned you in <span class="font-semibold text-primary">#general</span>`,
    subtitle: `"Hey @user, can you take a look at the latest mockups for the landing page?"`,
  },
  {
    id: "n2",
    type: "task",
    isRead: true,
    timeAgo: "1 hour ago",
    titleHTML: `Task completed: <span class="font-semibold text-primary">Homepage Design</span>`,
    subtitle: `All subtasks have been marked as done.`,
    icon: "check_circle",
    iconColorClass: "bg-secondary-container text-on-secondary-container",
  },
  {
    id: "n3",
    type: "meeting",
    isRead: true,
    timeAgo: "3 hours ago",
    titleHTML: `Meeting starting in 5 minutes`,
    subtitle: `Weekly Sync with Design Team`,
    icon: "event",
    iconColorClass: "bg-surface-container-highest text-on-surface-variant",
  },
  {
    id: "n4",
    type: "comment",
    isRead: true,
    timeAgo: "Yesterday",
    titleHTML: `<span class="font-semibold text-primary">Sarah</span> commented on your document`,
    subtitle: `"I think we should revise section 3."`,
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getNotifications = async (): Promise<Notification[]> => {
  await delay(400);
  return [...mockNotifications];
};

export const markAllAsRead = async (): Promise<Notification[]> => {
  await delay(300);
  mockNotifications = mockNotifications.map(n => ({ ...n, isRead: true }));
  return [...mockNotifications];
};
