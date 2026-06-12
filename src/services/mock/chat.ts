export interface Channel {
  id: string;
  name: string;
  type: "public" | "private";
  unreadCount?: number;
  description?: string;
  tags?: string[];
}

export interface DirectMessage {
  id: string;
  userId: string;
  name: string;
  avatarUrl?: string;
  isOnline?: boolean;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  userId: string;
  text: string;
  timestamp: string; // e.g. "9:41 AM"
  dateSeparator?: string; // e.g. "Today, Oct 24"
  attachment?: {
    name: string;
    size: string;
    icon: string;
  };
  repliesCount?: number;
  lastReplyTime?: string;
}

export interface ChatMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  isOnline?: boolean;
}

// Mock Data
export const mockChannels: Channel[] = [
  { id: "c1", name: "general", type: "public" },
  { id: "c2", name: "announcements", type: "public", unreadCount: 3 },
  { id: "design-sync", name: "design-sync", type: "public", description: "Sync channel for the core product design team. Daily standups and design system updates live here.", tags: ["Design", "Core Team"] },
  { id: "c4", name: "engineering-leads", type: "private" },
];

export const mockDirectMessages: DirectMessage[] = [
  { id: "dm1", userId: "u2", name: "Alex Chen", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC1UDkF5RHxP3KrGi1G-NmHPsM37g2Mhc8RDONUEWgENMPpgnSyqZZWilrtRiqJfJMpDYLy8qewWHUgeAodY-bTmmW45eVWlBQMvjOYbXZ-i1-05G9bR6OIisiwYM4F-grKVCt7NAdU7s6UCy2l0MPvjMzDoJFlzYgmja_38lCu3AqkVJh3bIrcKqph19uMBpolDqm3UsljUpBe4uWOXOM7k8b48mi7tJ_nOHf83XuQD2bs4593rTXV-9dE5ewJ_EcNHeyuNzVyPah", isOnline: true },
  { id: "dm2", userId: "u3", name: "Sarah Miller", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwe9hQnWMLQh0PI68zmf5iEBAozkKfheHYJI9BMbd396d4lmbkjTZ61KpngcKNqLFt2krDkMgZ2z3jrGNSQUsyrxaQpwJEkk2Tr5QwljQ9cG4avEbJAZZwfXz5MwWm4DVMGXqY-3Y9cRJiqd1HfgPGTWWsrnwTNYs36UU7J5r8m4n-DpVvQKpYowSo4TG5qGxvvQSjcBETNNczBVW7WDlAy4PZPCbZkq3ktbxn3BCczBXiuQszLCVe80RWAhq8Imx4r76W_4FT1l1a", isOnline: false },
];

export const mockMembers: Record<string, ChatMember> = {
  "u1": { id: "u1", name: "You", role: "Owner", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhcU1E8CCeTbcc-7xI1ffhO9__eSarSVzamNzW1Z3JCxl9Y7V8KlT1xwPcAyNqswWl8v7yh7kmuqEHAKuK0X7JGF--cualCe7qu_e7TmxSAIWTMO6Sg1TFCSXLa1heWlp4jLNEEUc3j39UdG_ufTqOy244nfAsWA7uHGEdvkhETOgBN4DkIhyQihuNMYQbqwpMBjqDkBsKOLWh_6PKDfmXuJsKiHJxGkDPPlD6F1GmmPTtmODCb_-OstnKVZH_0soXQDX51PHQpVRk", isOnline: true },
  "u2": { id: "u2", name: "Alex Chen", role: "UX Engineer (Offline)", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBC1UDkF5RHxP3KrGi1G-NmHPsM37g2Mhc8RDONUEWgENMPpgnSyqZZWilrtRiqJfJMpDYLy8qewWHUgeAodY-bTmmW45eVWlBQMvjOYbXZ-i1-05G9bR6OIisiwYM4F-grKVCt7NAdU7s6UCy2l0MPvjMzDoJFlzYgmja_38lCu3AqkVJh3bIrcKqph19uMBpolDqm3UsljUpBe4uWOXOM7k8b48mi7tJ_nOHf83XuQD2bs4593rTXV-9dE5ewJ_EcNHeyuNzVyPah", isOnline: false },
  "u3": { id: "u3", name: "Sarah Miller", role: "Design Lead", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwe9hQnWMLQh0PI68zmf5iEBAozkKfheHYJI9BMbd396d4lmbkjTZ61KpngcKNqLFt2krDkMgZ2z3jrGNSQUsyrxaQpwJEkk2Tr5QwljQ9cG4avEbJAZZwfXz5MwWm4DVMGXqY-3Y9cRJiqd1HfgPGTWWsrnwTNYs36UU7J5r8m4n-DpVvQKpYowSo4TG5qGxvvQSjcBETNNczBVW7WDlAy4PZPCbZkq3ktbxn3BCczBXiuQszLCVe80RWAhq8Imx4r76W_4FT1l1a", isOnline: true },
};

export const mockMessages: ChatMessage[] = [
  {
    id: "m1",
    channelId: "design-sync",
    userId: "u3",
    text: "Hey team, I've just updated the Figma files with the new forest green palette we discussed. <a class=\"text-secondary hover:underline\" href=\"#\">@Alex</a> can you take a look at the contrast ratios on the primary buttons?",
    timestamp: "9:41 AM",
    dateSeparator: "Today, Oct 24",
  },
  {
    id: "m2",
    channelId: "design-sync",
    userId: "u2",
    text: "Looks solid. The white text on the <code class=\"bg-surface-container-highest px-1 rounded text-sm font-mono text-tertiary\">#1A302B</code> background hits AAA compliance. Checked the secondary buttons too, the sage stroke works nicely on the cream background.",
    timestamp: "9:55 AM",
    attachment: {
      name: "Contrast_Report_v2.pdf",
      size: "1.2 MB",
      icon: "picture_as_pdf",
    },
    repliesCount: 2,
    lastReplyTime: "10:15 AM",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getChannels = async (): Promise<Channel[]> => {
  await delay(300);
  return mockChannels;
};

export const getDirectMessages = async (): Promise<DirectMessage[]> => {
  await delay(300);
  return mockDirectMessages;
};

export const getChannelMessages = async (channelId: string): Promise<ChatMessage[]> => {
  await delay(500);
  return mockMessages.filter((m) => m.channelId === channelId);
};

export const getChannelDetails = async (channelId: string): Promise<{ channel: Channel; members: ChatMember[] }> => {
  await delay(300);
  const channel = mockChannels.find((c) => c.id === channelId);
  if (!channel) throw new Error("Channel not found");
  
  // Return mock members for demo
  return { channel, members: Object.values(mockMembers) };
};
