"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function TopNavBar() {
  const pathname = usePathname();
  const [searchPlaceholder, setSearchPlaceholder] = useState("Search workspace...");

  useEffect(() => {
    if (pathname.startsWith("/teams")) {
      setSearchPlaceholder("Search teams...");
    } else if (pathname.startsWith("/tasks")) {
      setSearchPlaceholder("Search tasks...");
    } else if (pathname.startsWith("/meetings")) {
      setSearchPlaceholder("Search meetings...");
    } else if (pathname.startsWith("/chat")) {
      setSearchPlaceholder("Search conversations...");
    } else if (pathname.startsWith("/ai")) {
      setSearchPlaceholder("Ask AI assistant...");
    } else if (pathname.startsWith("/settings")) {
      setSearchPlaceholder("Search settings...");
    } else {
      setSearchPlaceholder("Search workspace...");
    }
  }, [pathname]);

  return (
    <header className="bg-surface text-primary font-body-md text-body-md fixed top-0 right-0 left-64 h-16 border-b border-outline-variant flex items-center justify-between px-md z-40 transition-all duration-300">
      {/* Search Bar (Left) */}
      <div className="flex-1 max-w-md relative flex items-center">
        <span className="material-symbols-outlined absolute left-3 text-on-surface-variant">
          search
        </span>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 font-body-sm text-body-sm placeholder:text-on-surface-variant placeholder:transition-all"
          placeholder={searchPlaceholder}
          type="text"
        />
      </div>

      {/* Actions (Right) */}
      <div className="flex items-center gap-sm">
        <button className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-colors flex items-center justify-center">
          <span className="material-symbols-outlined" data-icon="notifications">
            notifications
          </span>
        </button>

        <button className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-colors flex items-center justify-center relative">
          <span
            className="material-symbols-outlined"
            data-icon="notifications_active"
          >
            notifications_active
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
