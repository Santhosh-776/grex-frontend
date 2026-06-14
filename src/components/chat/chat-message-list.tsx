"use client";

import * as React from "react";
import { ChatMessage, ChatMember } from "@/services/mock/chat";
import { ChatMessageItem } from "./chat-message-item";
import { useAuth } from "@/hooks/use-auth";

interface ChatMessageListProps {
  messages?: ChatMessage[];
  isLoading: boolean;
  channelName: string;
  members: ChatMember[];
  onReply?: (messageId: string) => void;
  onReact?: (messageId: string, emoji: string) => void;
  onMoreActions?: (messageId: string, action: 'copy' | 'pin' | 'delete') => void;
}

export function ChatMessageList({
  messages,
  isLoading,
  channelName,
  members,
  onReply,
  onReact,
  onMoreActions,
}: ChatMessageListProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  // Scroll to bottom when messages load or change
  React.useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto p-md space-y-lg custom-scrollbar">
        <div className="animate-pulse space-y-4">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container-high"></div>
            <div className="flex-1 space-y-2">
              <div className="w-32 h-4 bg-surface-container-high rounded"></div>
              <div className="w-full h-16 bg-surface-container-high rounded"></div>
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <div className="flex-1 space-y-2 flex flex-col items-end">
              <div className="w-32 h-4 bg-surface-container-high rounded"></div>
              <div className="w-2/3 h-12 bg-surface-container-high rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-on-surface-variant">
        <span className="material-symbols-outlined text-[48px] mb-2 opacity-50">forum</span>
        <p className="font-body-lg">This is the start of the #{channelName} channel.</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto p-md custom-scrollbar bg-surface-container-lowest"
      style={{ backgroundImage: "url('/chat-bg-pattern.png')", backgroundBlendMode: "overlay" }}
    >
      {messages.map((message) => {
        const memberMatch = members.find((m) => m.id === message.userId);
        const sender = { 
            id: message.userId, 
            name: message.sender?.name || memberMatch?.name || "User", 
            avatarUrl: message.sender?.profileImage || memberMatch?.avatarUrl,
            role: memberMatch?.role || "member" 
        };
        const isMine = user?.id === message.userId;

        return (
          <div key={message.id}>
            {message.dateSeparator && (
              <div className="flex items-center justify-center my-md">
                <div className="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-3 py-1 rounded-full border border-outline-variant shadow-sm">
                  {message.dateSeparator}
                </div>
              </div>
            )}
            <ChatMessageItem
              message={message}
              sender={sender}
              isMine={isMine}
              onReply={onReply}
              onReact={onReact}
              onMoreActions={onMoreActions}
            />
          </div>
        );
      })}
    </div>
  );
}
