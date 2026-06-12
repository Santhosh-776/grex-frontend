"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useChannels, useDirectMessages } from "@/hooks/use-chat";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ChatSidebar() {
  const pathname = usePathname();
  const { data: channels, isLoading: channelsLoading } = useChannels();
  const { data: dms, isLoading: dmsLoading } = useDirectMessages();

  // Extract active channelId from URL if present
  const activeChannelId = pathname.split("/chat/")[1];

  return (
    <aside className="w-64 bg-surface-container-lowest border-r border-outline-variant flex-shrink-0 hidden lg:flex flex-col h-full">
      {/* Channels List */}
      <div className="p-4 border-b border-outline-variant">
        <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">Channels</h3>
        <div className="space-y-1">
          {channelsLoading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-6 bg-surface-container-high rounded w-3/4"></div>
              <div className="h-6 bg-surface-container-high rounded w-5/6"></div>
            </div>
          ) : (
            channels?.map((channel) => {
              const isActive = activeChannelId === channel.id;
              return (
                <Link
                  key={channel.id}
                  href={`/chat/${channel.id}`}
                  className={cn(
                    "flex items-center justify-between px-2 py-1.5 rounded-md group transition-colors",
                    isActive
                      ? "bg-secondary-container text-on-secondary-container font-medium"
                      : "text-on-surface-variant hover:bg-surface-container-low"
                  )}
                >
                  <div className="flex items-center gap-xs font-body-sm text-body-sm">
                    <span className={cn("material-symbols-outlined text-sm", !isActive && "opacity-70")}>
                      {channel.type === "private" ? "lock" : "tag"}
                    </span>
                    {channel.name}
                  </div>
                  {!!channel.unreadCount && (
                    <span className="bg-primary-container text-on-primary-container text-[10px] px-1.5 rounded-full font-label-sm">
                      {channel.unreadCount}
                    </span>
                  )}
                </Link>
              );
            })
          )}
        </div>
      </div>

      {/* DMs List */}
      <div className="p-4 flex-1 overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between mb-sm">
          <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Direct Messages</h3>
          <Button variant="unstyled" size="none" className="text-on-surface-variant hover:text-primary">
            <span className="material-symbols-outlined text-sm">add</span>
          </Button>
        </div>
        <div className="space-y-2">
          {dmsLoading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-8 bg-surface-container-high rounded w-full"></div>
              <div className="h-8 bg-surface-container-high rounded w-full"></div>
            </div>
          ) : (
            dms?.map((dm) => (
              <Link
                key={dm.id}
                href={`/chat/${dm.id}`}
                className="flex items-center gap-sm p-1.5 rounded-md hover:bg-surface-container-low transition-colors"
              >
                <div className="relative">
                  {dm.avatarUrl ? (
                    <Image
                      src={dm.avatarUrl}
                      alt={dm.name}
                      width={24}
                      height={24}
                      className="w-6 h-6 rounded-full object-cover border border-outline-variant"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-surface-container-highest flex items-center justify-center font-label-sm text-[10px]">
                      {dm.name.charAt(0)}
                    </div>
                  )}
                  <div
                    className={cn(
                      "absolute bottom-0 right-0 w-2 h-2 rounded-full border border-surface-container-lowest",
                      dm.isOnline ? "bg-secondary" : "bg-outline"
                    )}
                  ></div>
                </div>
                <span className={cn("font-body-sm text-body-sm truncate", dm.isOnline ? "text-on-surface" : "text-on-surface-variant")}>
                  {dm.name}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
