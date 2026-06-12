"use client";

import { SideNavBar } from "@/components/dashboard/side-navbar";
import { TopNavBar } from "@/components/dashboard/top-navbar";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sidebarOpen = useWorkspaceStore((state) => state.sidebarOpen);

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased overflow-hidden flex h-screen">
      {/* Sidebar - fixed width */}
      <SideNavBar />

      {/* Main Workspace Area - offset by sidebar width */}
      <div
        className={cn(
          "flex-1 flex flex-col h-screen relative transition-all duration-300",
          sidebarOpen ? "ml-64" : "ml-[80px]"
        )}
      >
        <TopNavBar />

        {/* Full-bleed Canvas area for Chat interface */}
        {/* We use mt-16 to offset the fixed TopNavBar, but no other padding to allow the chat interface to be edge-to-edge */}
        <main className="flex-1 overflow-hidden mt-16 flex bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
