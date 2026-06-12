"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useNotifications, useMarkAllAsRead } from "@/hooks/use-notifications";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function NotificationsPanel() {
  const { notificationsOpen, setNotificationsOpen } = useWorkspaceStore();
  const { data: notifications, isLoading } = useNotifications();
  const markAllAsReadMutation = useMarkAllAsRead();

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNotificationsOpen(false);
    };
    if (notificationsOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [notificationsOpen, setNotificationsOpen]);

  // Don't render until client-side hydration to match store, though Zustand usually handles this.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const unreadCount = notifications?.filter(n => !n.isRead).length || 0;

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-primary-container/20 backdrop-blur-[8px] z-40 transition-opacity duration-300",
          notificationsOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setNotificationsOpen(false)}
      ></div>

      {/* Slide-over Panel */}
      <aside 
        className={cn(
          "fixed top-0 right-0 h-screen w-full md:w-[400px] bg-surface-container-lowest shadow-[0_4px_24px_rgba(26,48,43,0.08)] z-50 flex flex-col border-l border-outline-variant transition-transform duration-300 ease-in-out",
          notificationsOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between px-md py-sm border-b border-outline-variant shrink-0 bg-surface-container-lowest">
          <h2 className="font-headline-md text-headline-md text-primary">Notifications</h2>
          <div className="flex items-center gap-sm">
            {unreadCount > 0 && (
              <Button variant="unstyled" size="none" 
                onClick={() => markAllAsReadMutation.mutate()}
                className="text-label-md font-label-md text-secondary hover:text-primary transition-colors flex items-center gap-xs"
              >
                <span className="material-symbols-outlined text-[18px]">done_all</span>
                Mark all as read
              </Button>
            )}
            <Button variant="unstyled" size="none" 
              onClick={() => setNotificationsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low text-on-surface-variant transition-colors"
              aria-label="Close Notifications"
            >
              <span className="material-symbols-outlined">close</span>
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-0 m-0 custom-scrollbar">
          {isLoading ? (
            <div className="p-md space-y-4">
              <div className="animate-pulse flex gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container-high shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-surface-container-high rounded w-3/4"></div>
                  <div className="h-3 bg-surface-container-high rounded w-full"></div>
                </div>
              </div>
            </div>
          ) : notifications && notifications.length > 0 ? (
            notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={cn(
                  "p-md border-b border-surface-container-high transition-colors cursor-pointer group relative",
                  !notification.isRead 
                    ? "bg-primary-fixed/20 hover:bg-surface-container-low" 
                    : "bg-surface-container-lowest hover:bg-surface-container-low"
                )}
              >
                {/* Unread indicator bar */}
                {!notification.isRead && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"></div>
                )}
                
                <div className="flex gap-sm items-start">
                  {/* Avatar or Icon */}
                  {notification.avatarUrl ? (
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden shrink-0 flex items-center justify-center border border-outline-variant">
                      <Image 
                        src={notification.avatarUrl} 
                        alt="Avatar" 
                        width={40} 
                        height={40} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  ) : (
                    <div className={cn(
                      "w-10 h-10 rounded-full shrink-0 flex items-center justify-center border border-outline-variant",
                      notification.iconColorClass || "bg-surface-container-highest text-on-surface-variant"
                    )}>
                      <span className={cn(
                        "material-symbols-outlined", 
                        notification.isRead && "fill"
                      )}>
                        {notification.icon}
                      </span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p 
                      className="font-body-sm text-body-sm text-on-surface mb-xs"
                      dangerouslySetInnerHTML={{ __html: notification.titleHTML }}
                    />
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      {notification.subtitle}
                    </p>
                    <span className="font-label-sm text-label-sm text-outline mt-sm block">
                      {notification.timeAgo}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-xl text-center flex flex-col items-center justify-center h-48">
              <span className="material-symbols-outlined text-[48px] text-outline-variant mb-md">notifications_off</span>
              <p className="font-body-md text-body-md text-on-surface-variant">You're all caught up!</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
