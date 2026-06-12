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
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5I8ic6Y_TtdLFTAK_a3UbNqveq9ZgdoHr665NW-zTxiaO8ERs5xVgl7A4aXipbDJj5adwjFStYsUyvBRvgZHiGk-Z8P8pa_bxrTdjTGGYZIuGw424VVQImiNLZ_thL07QjEgVvqg1KLhb6jUaFxajuUynBim1vE2HxG-YPKGtWAz15vOZFY3XLVIbAhO5nCSTAF1dAIIhGoKCX7O9SbgZZEO4Lj6wVp8mShPitLIBJCaW5kQXOmj0mXl85kneLhVdHr8VefGIBpUl",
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
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAN3a0jlxiMY8UmTG5e57UATbidGlNseLcpApsFDzw6UlBvGuPPf5PfKqEz6zHsEP2W9eA7U68OM6ybPUD_CZozk6tDfxqjTJTDQvy6nMOVT03njpL8y8su0_jCuiRCQ30PN5BAhFTCzQy3fd5H4cnCj6_kYItGKqU1dBon42ao67Pn7ansGEYmFtAnXqRI1wO5MoCELCuXanbM9dbpVaqPznhNy-6PnkLqKPdORzR-Y_Rq3T_wwZOgCaBLEcDjncbIMkkyu0L17TE",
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
