"use client";

import Image from "next/image";
import { useChannelDetails } from "@/hooks/use-chat";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ChatDetailsProps {
  channelId: string;
}

export function ChatDetails({ channelId }: ChatDetailsProps) {
  const { data: details, isLoading } = useChannelDetails(channelId);

  if (isLoading) {
    return (
      <aside className="w-72 bg-surface-container-lowest border-l border-outline-variant flex-shrink-0 hidden xl:flex flex-col h-full animate-pulse">
        <div className="p-md border-b border-outline-variant">
          <div className="h-6 w-24 bg-surface-container-high rounded"></div>
        </div>
        <div className="p-md space-y-4">
          <div className="h-4 w-full bg-surface-container-high rounded"></div>
          <div className="h-4 w-5/6 bg-surface-container-high rounded"></div>
          <div className="h-24 w-full bg-surface-container-high rounded mt-4"></div>
        </div>
      </aside>
    );
  }

  if (!details) {
    return (
      <aside className="w-72 bg-surface-container-lowest border-l border-outline-variant flex-shrink-0 hidden xl:flex flex-col h-full items-center justify-center text-on-surface-variant p-4 text-center">
        Select a channel to view details
      </aside>
    );
  }

  const { channel, members } = details;

  return (
    <aside className="w-72 bg-surface-container-lowest border-l border-outline-variant flex-shrink-0 hidden xl:flex flex-col h-full">
      <div className="p-md border-b border-outline-variant flex items-center justify-between">
        <h3 className="font-label-md text-label-md font-bold text-on-surface">Details</h3>
        <Button variant="unstyled" size="none" className="text-on-surface-variant hover:bg-surface-container-low p-1 rounded-full transition-colors">
          <span className="material-symbols-outlined text-sm">close</span>
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* About Channel */}
        <div className="p-md border-b border-surface-container-highest">
          <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
            About #{channel.name}
          </h4>
          {channel.description && (
            <p className="font-body-sm text-body-sm text-on-surface mb-3">{channel.description}</p>
          )}
          {channel.tags && channel.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {channel.tags.map((tag, index) => (
                <span
                  key={index}
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium",
                    index === 0
                      ? "bg-secondary-container bg-opacity-30 text-secondary-fixed-variant"
                      : "bg-surface-container-high text-on-surface-variant"
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Members */}
        <div className="p-md">
          <div className="flex items-center justify-between mb-sm">
            <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Members ({members.length})
            </h4>
            <Button variant="unstyled" size="none" className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-sm">person_add</span>
            </Button>
          </div>
          <div className="space-y-3 mt-sm">
            {members.map((member) => (
              <div key={member.id} className="flex items-center gap-sm">
                <div className="relative shrink-0">
                  {member.avatarUrl ? (
                    <Image
                      src={member.avatarUrl}
                      alt={member.name}
                      width={32}
                      height={32}
                      className={cn(
                        "w-8 h-8 rounded-full object-cover border border-outline-variant",
                        !member.isOnline && "opacity-60 grayscale"
                      )}
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center font-label-md">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-label-md text-label-md text-on-surface truncate">
                    {member.name} {member.role === "Owner" && <span className="text-on-surface-variant font-normal text-xs">(Owner)</span>}
                  </div>
                  <div className={cn("font-body-sm text-body-sm text-xs flex items-center gap-1", member.isOnline ? "text-secondary" : "text-on-surface-variant")}>
                    {member.isOnline ? (
                      <>
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div> Online
                      </>
                    ) : (
                      member.role !== "Owner" ? member.role : "Offline"
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="unstyled" size="none" className="w-full mt-4 py-1.5 text-center text-sm font-medium text-secondary hover:bg-surface-container-low rounded transition-colors">
            View All
          </Button>
        </div>
      </div>
    </aside>
  );
}
