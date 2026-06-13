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
        <main className={cn("flex-1 overflow-y-auto mt-16 bg-surface", !isChat && "p-margin-desktop pb-xl")}>
          <div className={cn("mx-auto flex flex-col gap-md h-full", !isChat && "max-w-[1400px]")}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
