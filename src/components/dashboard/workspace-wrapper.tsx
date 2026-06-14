"use client";

import { SideNavBar } from "@/components/dashboard/side-navbar";
import { TopNavBar } from "@/components/dashboard/top-navbar";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

import { usePathname } from "next/navigation";

export function WorkspaceWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const sidebarOpen = useWorkspaceStore((state) => state.sidebarOpen);
  const pathname = usePathname();
  const isChat = pathname.startsWith("/chat");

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

        {/* Scrollable Canvas area for the specific route's page.tsx */}
        <main className={cn(
          "flex-1 bg-surface",
          isChat ? "overflow-hidden flex flex-col h-[calc(100vh-64px)] mt-16" : "overflow-y-auto mt-16 p-margin-desktop pb-xl"
        )}>
          <div className={cn(
            "flex flex-col",
            isChat ? "h-full w-full flex-1 min-h-0" : "mx-auto gap-md max-w-[1400px]"
          )}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
