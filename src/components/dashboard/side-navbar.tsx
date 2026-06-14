"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { name: "Teams", href: "/teams", icon: "groups" },
  { name: "Meetings", href: "/meetings", icon: "video_call" },
  { name: "Chat", href: "/chat", icon: "forum" },
  { name: "AI Assistant", href: "/ai", icon: "smart_toy" },
  { name: "Settings", href: "/settings", icon: "settings" },
];

export function SideNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, toggleSidebar } = useWorkspaceStore();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav
      className={cn(
        "relative bg-tertiary text-on-tertiary font-label-md text-label-md h-screen fixed left-0 top-0 shadow-md flex flex-col py-md z-50 transition-all duration-300",
        sidebarOpen ? "w-64" : "w-[80px]"
      )}
    >
      {/* Header */}
      <div className={cn("mb-lg flex", sidebarOpen ? "items-center px-4" : "flex-col items-center gap-4")}>
        <div className={cn("flex items-center", sidebarOpen ? "gap-3" : "flex-col gap-4")}>
          <Button variant="unstyled" size="none"
            onClick={toggleSidebar}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-tertiary-container hover:bg-tertiary-fixed/20 transition-colors cursor-pointer shrink-0 text-on-tertiary"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </Button>

          <div className={cn("flex items-center", sidebarOpen ? "gap-2" : "justify-center")}>
            <img
              alt="Grex Logo"
              className="w-8 h-8 rounded-md bg-surface-container-lowest p-0.5 shadow-level-1 shrink-0"
              src="data:image/png;base64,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"
            />
            {sidebarOpen && (
              <span className="font-headline-md text-headline-md font-bold text-on-tertiary tracking-tight overflow-hidden whitespace-nowrap">
                Grex
              </span>
            )}
          </div>
        </div>
      </div>


      {/* Main Navigation */}
      <div className="flex-1 flex flex-col gap-xs px-2 ">

        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "py-2 rounded-lg flex items-center transition-all overflow-hidden whitespace-nowrap",
                sidebarOpen ? "px-4 gap-sm" : "px-0 justify-center",
                isActive
                  ? sidebarOpen
                    ? "text-primary-fixed bg-primary-container opacity-90 mx-2"
                    : "text-primary-fixed bg-primary-container opacity-90 mx-auto w-10"
                  : "text-on-tertiary-container hover:text-secondary hover:bg-surface-container-highest cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "material-symbols-outlined",
                  isActive && "fill"
                )}
                data-icon={item.icon}
              >
                {item.icon}
              </span>
              {sidebarOpen && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-xs px-2 mb-sm">
        {user && (
          <div className={cn("flex items-center gap-sm p-2 rounded-lg bg-tertiary-container text-on-tertiary-container", sidebarOpen ? "" : "justify-center")}>
            <div className="relative w-8 h-8 shrink-0">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-full h-full rounded-full border border-tertiary-fixed/30 object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-[24px] w-full h-full flex items-center justify-center bg-surface-container rounded-full text-on-surface-variant">
                  account_circle
                </span>
              )}
            </div>
            {sidebarOpen && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-label-sm text-label-sm truncate font-semibold">{user.name}</span>
                <span className="font-body-sm text-body-sm opacity-80 truncate text-[11px]">{user.email}</span>
              </div>
            )}
          </div>
        )}
        <button
          onClick={handleLogout}
          className={cn(
            "text-on-tertiary-container hover:text-error py-2 hover:bg-surface-container-highest transition-colors rounded-lg flex items-center cursor-pointer overflow-hidden whitespace-nowrap text-left",
            sidebarOpen ? "px-4 gap-sm" : "px-0 justify-center"
          )}
        >
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>

      {/* Footer Links */}
      <div className="px-2 flex flex-col gap-xs border-t border-tertiary-container pt-sm">
        <Link
          href="/help"
          className={cn(
            "text-on-tertiary-container hover:text-on-tertiary py-2 hover:bg-surface-container-highest transition-colors rounded-lg flex items-center cursor-pointer overflow-hidden whitespace-nowrap",
            sidebarOpen ? "px-4 gap-sm" : "px-0 justify-center"
          )}
        >
          <span className="material-symbols-outlined" data-icon="help">
            help
          </span>
          {sidebarOpen && <span>Help</span>}
        </Link>
        <Link
          href="/support"
          className={cn(
            "text-on-tertiary-container hover:text-on-tertiary py-2 hover:bg-surface-container-highest transition-colors rounded-lg flex items-center cursor-pointer overflow-hidden whitespace-nowrap",
            sidebarOpen ? "px-4 gap-sm" : "px-0 justify-center"
          )}
        >
          <span className="material-symbols-outlined" data-icon="contact_support">
            contact_support
          </span>
          {sidebarOpen && <span>Support</span>}
        </Link>

      </div>
    </nav>
  );
}
