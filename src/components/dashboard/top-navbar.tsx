"use client";

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

export function TopNavBar() {
  const sidebarOpen = useWorkspaceStore((state) => state.sidebarOpen);

  return (
    <header 
      className={cn(
        "bg-surface text-primary font-body-md text-body-md fixed top-0 right-0 h-16 border-b border-outline-variant flex items-center justify-between px-md z-40 transition-all duration-300",
        sidebarOpen ? "left-64" : "left-[80px]"
      )}
    >
      {/* Search Bar (Left) */}
      <div className="flex-1 max-w-3/4">
        <div className="relative hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow shadow-[0_1px_2px_0_rgba(26,48,43,0.05)]"
            placeholder="search workspace..."
            type="text"
          />
        </div>
        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-on-surface hover:bg-surface-container-low rounded-lg transition-colors">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {/* Actions (Right) */}
      <div className="flex items-center gap-sm">
        <button className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-colors flex items-center justify-center relative">
          <span
            className="material-symbols-outlined"
            data-icon="notifications"
          >
            notifications
          </span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>

        <div className="h-8 w-px bg-outline-variant mx-1"></div>

        <button className="flex items-center gap-2 hover:bg-surface-container-low p-1 pr-3 rounded-full transition-colors border border-transparent hover:border-outline-variant">
          <img
            alt="User Avatar"
            className="w-8 h-8 rounded-full object-cover bg-surface-container shadow-level-1"
            src="https://i.pravatar.cc/150?img=68"
          />
          <span className="font-label-md text-label-md text-primary">Alex</span>
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
            expand_more
          </span>
        </button>
      </div>
    </header>
  );
}
