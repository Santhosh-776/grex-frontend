"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCreateChannel } from "@/hooks/use-chat";
import { Channel } from "@/services/mock/chat";

interface ChatChannelPanelProps {
  teamId: string;
  channels: Channel[];
  selectedChannelId: string;
  onSelectChannel: (channelId: string) => void;
  isLoading?: boolean;
}

export function ChatChannelPanel({
  teamId,
  channels,
  selectedChannelId,
  onSelectChannel,
  isLoading,
}: ChatChannelPanelProps) {
  const [showNewChannel, setShowNewChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");
  const { mutate: createChannel, isPending } = useCreateChannel(teamId);

  const handleCreateChannel = () => {
    const name = newChannelName.trim().toLowerCase().replace(/\s+/g, "-");
    if (!name) return;

    createChannel(name, {
      onSuccess: (channel) => {
        setNewChannelName("");
        setShowNewChannel(false);
        onSelectChannel(channel.id);
      },
    });
  };

  return (
    <div className="w-52 flex-shrink-0 bg-surface-container-low border-r border-outline-variant flex flex-col h-full">
      {/* Header */}
      <div className="px-3 py-3 border-b border-outline-variant flex items-center justify-between">
        <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          Channels
        </h3>
        <button
          title="Add channel"
          className="text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full w-6 h-6 flex items-center justify-center transition-colors"
          onClick={() => setShowNewChannel((v) => !v)}
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
        </button>
      </div>

      {/* Channel List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar py-2">
        {isLoading ? (
          <div className="px-3 animate-pulse space-y-2">
            <div className="h-7 bg-surface-container-high rounded w-full" />
            <div className="h-7 bg-surface-container-high rounded w-3/4" />
          </div>
        ) : (
          channels.map((channel) => {
            const isActive = channel.id === selectedChannelId;
            const isAi = channel.id.startsWith("ai-channel-") || channel.name === "AI";
            return (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-1.5 text-sm transition-colors text-left relative",
                  isActive
                    ? "bg-secondary-container text-on-secondary-container font-medium"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
                  isAi && !isActive && "text-primary hover:text-primary-container"
                )}
              >
                <span
                  className={cn(
                    "material-symbols-outlined text-[15px] flex-shrink-0",
                    isActive ? "text-on-secondary-container" : "opacity-60",
                    isAi && !isActive && "text-primary opacity-100"
                  )}
                >
                  {isAi ? "smart_toy" : "tag"}
                </span>
                <span className={cn("truncate", isAi && "font-semibold")}>
                  {isAi ? "AI Assistant" : channel.name}
                </span>
                {isAi && (
                  <span className="absolute right-3 top-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* New Channel Input */}
      {showNewChannel && (
        <div className="px-3 py-3 border-t border-outline-variant space-y-2">
          <p className="text-xs text-on-surface-variant font-medium">New channel</p>
          <input
            type="text"
            placeholder="e.g. random"
            value={newChannelName}
            autoFocus
            onChange={(e) => setNewChannelName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateChannel();
              if (e.key === "Escape") setShowNewChannel(false);
            }}
            className="w-full text-sm bg-surface-container border border-outline-variant rounded-md px-2 py-1.5 outline-none focus:border-primary text-on-surface placeholder:text-on-surface-variant/50"
          />
          <div className="flex gap-2">
            <button
              disabled={isPending || !newChannelName.trim()}
              onClick={handleCreateChannel}
              className="flex-1 text-xs py-1.5 bg-primary text-on-primary rounded-md font-medium disabled:opacity-50 hover:opacity-90 transition-opacity"
            >
              {isPending ? "Creating…" : "Create"}
            </button>
            <button
              onClick={() => { setShowNewChannel(false); setNewChannelName(""); }}
              className="text-xs px-3 py-1.5 text-on-surface-variant hover:text-on-surface rounded-md hover:bg-surface-container-high transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
