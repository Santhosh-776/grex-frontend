// Core Enums
export enum Role {
  OWNER = "OWNER",
  ADMIN = "ADMIN",
  MEMBER = "MEMBER",
  VIEWER = "VIEWER",
}

export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  OVERDUE = "OVERDUE",
}

export enum MeetingStatus {
  SCHEDULED = "SCHEDULED",
  ONGOING = "ONGOING",
  COMPLETED = "COMPLETED",
}

export enum RsvpStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  DECLINED = "DECLINED",
  TENTATIVE = "TENTATIVE",
}

export enum NotificationType {
  MEETING_REMINDER = "MEETING_REMINDER",
  MEETING_UPDATE = "MEETING_UPDATE",
  TASK_DUE = "TASK_DUE",
  TASK_ASSIGNED = "TASK_ASSIGNED",
}

// Data Models
export interface User {
  id: string;
  name: string;
  email: string;
  profileImage: string | null;
  jobTitle?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  userId: string;
  teamId: string;
  role: Role;
  joinedAt: string;
  user?: User;
}

export interface Team {
  id: string;
  name: string;
  description: string | null;
  shortDescription?: string | null;
  icon?: string | null;
  userId: string;
  createdAt: string;
  
  // Relations
  createdBy?: User;
  members?: TeamMember[];
  tasks?: Task[];
  
  // Computed fields (often returned by API)
  _count?: {
    members: number;
    tasks: number;
  };
}

export interface Task {
  id: string;
  teamId: string;
  title: string;
  description: string | null;
  dueDate: string;
  userId: string;
  status: TaskStatus;
  
  // Relations
  team?: Team;
  assignedTo?: User;
}

export interface Meeting {
  id: string;
  teamId: string;
  title: string;
  description: string | null;
  scheduledAt: string;
  userId: string;
  status: MeetingStatus;
  
  // Relations
  createdBy?: User;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  content: string;
  isRead: boolean;
  createdAt: string;
  
  taskId?: string | null;
  teamId?: string | null;
  meetingId?: string | null;
}

export interface WorkspaceFile {
  id: string;
  teamId: string;
  name: string;
  type: "folder" | "image" | "document" | "spreadsheet" | "other";
  size?: number; // In bytes
  url?: string;
  ownerId: string;
  lastModified: string;
  
  // Relations
  owner?: User;
}
