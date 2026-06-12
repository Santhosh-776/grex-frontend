import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, Team } from "@/types";

interface WorkspaceState {
  currentUser: User | null;
  activeTeamId: string | null;
  sidebarOpen: boolean;
  notificationsOpen: boolean;
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  setActiveTeamId: (id: string | null) => void;
  toggleSidebar: () => void;
  toggleNotifications: () => void;
  setNotificationsOpen: (open: boolean) => void;
}

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    (set) => ({
      currentUser: null,
      activeTeamId: null,
      sidebarOpen: true,
      notificationsOpen: false,

      setCurrentUser: (user) => set({ currentUser: user }),
      setActiveTeamId: (id) => set({ activeTeamId: id }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      toggleNotifications: () => set((state) => ({ notificationsOpen: !state.notificationsOpen })),
      setNotificationsOpen: (open) => set({ notificationsOpen: open }),
    }),
    {
      name: "workspace-storage", // stores in localStorage
    }
  )
);
