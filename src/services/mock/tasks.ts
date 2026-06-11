export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "High" | "Med" | "Low";

export interface TaskAssignee {
  initials: string;
  avatarUrl?: string;
  bgColorClass?: string; // e.g., 'bg-secondary-container'
  textColorClass?: string; // e.g., 'text-on-secondary-container'
}

export interface Task {
  id: string;
  teamId: string;
  status: TaskStatus;
  priority: TaskPriority;
  title: string;
  date: string; // e.g., 'Oct 12'
  assignee?: TaskAssignee;
  attachmentsCount?: number;
  commentsCount?: number;
}

const mockTasks: Record<string, Task[]> = {
  "1": [ // Assuming "1" is a generic teamId we might use
    {
      id: "t1",
      teamId: "1",
      status: "todo",
      priority: "High",
      title: "Design new landing page hero section",
      date: "Oct 12",
      assignee: {
        initials: "JS",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4a6eGbAgDuhrqBKeDXXqQdBmrVZ7BDwvnYB4wCSSNvK3CqTDX92aKYIhzHLmG06pV5aNeKlsFn2OcQDWx20UYNJWuoo08qEWgkEEzeQLA1c_E6sOQaHFklNaNAuhjt8jbHYHXYnFMRGA-gG-83Vr9bxw7wzyf96Ea0ExSOxICuN6GPWStx-x60dAi_JZvvxWS7PpE4-PgfpQf3uXbeG0OAWvo8Pr81mwYYbokk2qYkR9Qu_kAZ-sl4pobXDrbd_7coLSY9Iw43QZh",
      },
    },
    {
      id: "t2",
      teamId: "1",
      status: "todo",
      priority: "Low",
      title: "Update typography documentation in Wiki",
      date: "Oct 15",
      assignee: {
        initials: "JD",
        bgColorClass: "bg-secondary-container",
        textColorClass: "text-on-secondary-container",
      },
    },
    {
      id: "t3",
      teamId: "1",
      status: "todo",
      priority: "Med",
      title: "Client feedback review meeting preparation",
      date: "Today",
      assignee: {
        initials: "MR",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0p9OFKxVu5dKHB-oqdjHMAW68Hq1qBKkrnyf7MkCUw83ZN9r6QxE79nbUP7M2PG_qwlYz1zqwzR3CggACLSrEbvow50d-kM0HDXMBQkIefGKD77KGTHCZLPaDEBQatUvKwrxnEphmA6qhGmm8CRjSKzNDZq1mktUp3BjfQ4agGEeERGsR5WIe1T75zkS9tyMY046tR_IW6xw6nr0JzVHPnA4aGjFcFHULMS_7PS8KTCPh-rugDu0YdCbS9SXfh8ZbNHoqII3IytIZ",
      },
    },
    {
      id: "t4",
      teamId: "1",
      status: "in_progress",
      priority: "Med",
      title: "Implement authentication flow in React",
      date: "Oct 14",
      assignee: {
        initials: "AD",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAovZEyeCZR5Xg94CfC6ojAYT9GmUNRU_ypV9vKZNYn4rJ57F2V1pVeoVrym2jIVtjTUWxupYRMp5NYBvJTHETURma3xXK91cS6KKbImL7mmeChGcvhePQIIBoUZN5ygyv6wvbzOlKnDsYTWUrOM7YYL4KVvtxr1-9T-IIjnQNL_jvPXdBpDzdxBNbBUJwbIAQXO5zp51lLbBC2VuQdqeCAjKC2bdrUhIlO5DsMnsbvf9sqtEzQ2u9n9Eji1mWUOyo3mfUcmVhl5gdB",
      },
    },
    {
      id: "t5",
      teamId: "1",
      status: "in_progress",
      priority: "High",
      title: "Fix critical navigation bug on mobile",
      date: "Oct 11",
      assignee: {
        initials: "EW",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDy2UTDPrz_P1VOzZ1NkfJxloOESqo30w68R-NoHqQRlWQ0AoA3MFaZ6zB8KqmD1IlxDBxzdI3vZE35Nz73ZWxH2lnZYIgpABdbZtDRKJUxierxJWmDHY_IXwCKxKt2Kn8AjL9fpqjdrzBmroc2jrssXMr5nWpmSDOgWtwpuNzkWRAzRxc1mTVvrZGUdrjoIg2XtIYJjW1BKbCMH4QCMHsfJHH-VCIUjynxd_CKJV1aGto-biW1cVqzXg6kq_3EK7e-mzwKGel3nlp3",
      },
    },
    {
      id: "t6",
      teamId: "1",
      status: "review",
      priority: "Med",
      title: "Draft Q3 Performance Report",
      date: "Oct 10",
      attachmentsCount: 2,
      commentsCount: 5,
      assignee: {
        initials: "SW",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3MSsw5U902bYF-ygJTRMz4W9XKDIfMwfjjlK3aiDH7wSE_6x1mirkLpdJFSkIADs1tF0UbIS_PBCNbazmV3OFVMY5nnhb4p8Hd9jyg16TPPqhXrr1fztcFH2PdTvx_dNams5tQ-CiaFe9qksCYgRrZNlcnHTgDMrDPd_iZe0ZMHUMvIdS7pEmFaKjECH3QEm_QPbTQnN-HxMHa0A4QpI2tjQ7uNuvzPXHbk4Dc8d9B9opsGbQZeYRGGGaffIew_VFAjUQZqrMa9pn",
      },
    },
    {
      id: "t7",
      teamId: "1",
      status: "done",
      priority: "Low",
      title: "Setup new project repository",
      date: "Oct 08",
      assignee: {
        initials: "JD",
        bgColorClass: "bg-surface-container-highest",
        textColorClass: "text-on-surface-variant",
      },
    },
    {
      id: "t8",
      teamId: "1",
      status: "done",
      priority: "High",
      title: "Kickoff meeting with stakeholders",
      date: "Oct 05",
      assignee: {
        initials: "MR",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNhTcC5m3tOTY6c50VSu7hZbVQZHKy8towe02TYBClL6uN8slfQPj2A2HVMfRRZse_PFGV4tlv692o6WYmOIof29RKTJUMR5DmgZ2JD-RLevpntxpypjvbeO6k2r2ovlSnlmDmSPM7l4Sn3fweckApv89TDOUKQbjh40a0y7x0XP2sypSklBPuapovWnl6RLRyOi2UV7Zp7SvIzAuNpJq3LsOrGp0qO73uIpbpkKj0HwZZFt2dIk_6cQrKbQONrC_DD4W43lgdghmL",
      },
    },
  ],
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getTasksByTeamId = async (teamId: string): Promise<Task[]> => {
  await delay(800);
  // Return generic mock tasks if the teamId isn't explicitly mocked yet
  return mockTasks[teamId] || mockTasks["1"];
};

export const updateTaskStatus = async (taskId: string, newStatus: TaskStatus): Promise<Task> => {
  await delay(400);
  let updatedTask: Task | undefined;
  
  for (const teamId in mockTasks) {
    const taskIndex = mockTasks[teamId].findIndex((t) => t.id === taskId);
    if (taskIndex !== -1) {
      mockTasks[teamId][taskIndex] = { ...mockTasks[teamId][taskIndex], status: newStatus };
      updatedTask = mockTasks[teamId][taskIndex];
      break;
    }
  }

  if (!updatedTask) {
    throw new Error(`Task ${taskId} not found`);
  }

  return updatedTask;
};
