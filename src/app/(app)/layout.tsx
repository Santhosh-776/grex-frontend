"use client";

import { SideNavBar } from "@/components/dashboard/side-navbar";
import { TopNavBar } from "@/components/dashboard/top-navbar";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

export default function AppLayout({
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

        {/* Scrollable Canvas area for the specific route's page.tsx */}
        <main className="flex-1 overflow-y-auto mt-16 p-margin-desktop bg-surface pb-xl">
          <div className="max-w-[1400px] mx-auto flex flex-col gap-xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
