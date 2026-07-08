"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, useMemo } from "react";
import { 
  useChannelMessages, useSendMessage, useChannels,
  useDeleteMessage, useTogglePinMessage, useToggleReaction, useMarkMessagesRead 
} from "@/hooks/use-chat";
import { useTeamDetails } from "@/hooks/use-teams";
import { ChatMessageList } from "./chat-message-list";
import { ChatInputArea } from "./chat-input-area";
import { ChatChannelPanel } from "./chat-channel-panel";
import { ChatMessage } from "@/services/mock/chat";
import { useSocket } from "@/context/socket-context";
import { mapMessageFromBackend, BackendMessage } from "@/services/api/chat";
import { useAuth } from "@/hooks/use-auth";

interface ChatAreaProps {
  teamId: string;
}

export function ChatArea({ teamId }: ChatAreaProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { data: channels, isLoading: channelsLoading, isError: channelsError } = useChannels(teamId);

  // Track which channel is selected — default to the first one
  const [selectedChannelId, setSelectedChannelId] = useState("");
  const activeChannelId = selectedChannelId || channels?.[0]?.id || "";

  const { data: messages, isLoading: messagesLoading } = useChannelMessages(teamId, activeChannelId);
  const { data: teamDetails } = useTeamDetails(teamId);
  const { mutate: sendMessage } = useSendMessage(teamId, activeChannelId);
  const { mutate: deleteMessage } = useDeleteMessage(teamId, activeChannelId);
  const { mutate: togglePinMessage } = useTogglePinMessage(teamId, activeChannelId);
  const { mutate: toggleReaction } = useToggleReaction(teamId, activeChannelId);
  const { mutate: markMessagesRead } = useMarkMessagesRead(teamId);
  const { socket } = useSocket();
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  
  const activeChannel = channels?.find((c) => c.id === activeChannelId);
  const isAiChannel = activeChannel?.name === "AI";
  const isAiTyping = useMemo(() => {
    if (!isAiChannel || !messages || messages.length === 0) return false;
    const lastMessage = messages[messages.length - 1];
    return lastMessage.userId === user?.id && !lastMessage.isAiResponse;
  }, [isAiChannel, messages, user?.id]);

  // Use the single channel name or default
  const channelName = activeChannel?.name || "Chat";
  
  const members = useMemo(() => {
    if (!teamDetails?.members) return [];
    return teamDetails.members.map((m) => ({
      id: m.userId,
      name: m.user?.name || "Unknown User",
      role: m.role,
      avatarUrl: m.user?.profileImage || undefined,
      isOnline: false,
    }));
  }, [teamDetails]);

  // Join the socket room for this team so we can receive chat events
  useEffect(() => {
    if (socket && teamId) {
      // Need to extract joinTeam and leaveTeam from context, or just emit manually since we have socket
      socket.emit("room:join", { teamId });
      
      return () => {
        socket.emit("room:leave", { teamId });
      };
    }
  }, [socket, teamId]);

  // Mark messages read and clear replyingTo when channel changes
  useEffect(() => {
    if (activeChannelId) {
      markMessagesRead(activeChannelId);
      setReplyingTo(null);
    }
  }, [activeChannelId, markMessagesRead]);

  // Listen for live messages and read statuses
  useEffect(() => {
    if (!socket || !teamId || !activeChannelId) return;

    const handleNewMessage = (rawMessage: BackendMessage) => {
      const newMessage = mapMessageFromBackend(rawMessage);

      // Only append if it belongs to the active channel
      if (newMessage.channelId === activeChannelId) {
        queryClient.setQueryData<ChatMessage[]>(
          ["chat", "messages", teamId, activeChannelId],
          (oldMessages) => {
             if (!oldMessages) return [newMessage];
             
             // Deduplicate against optimistic updates
             // Replace any optimistic message with the exact same text and userId
             const index = oldMessages.findIndex(m => 
                m.id.startsWith("optimistic-") && 
                m.text === newMessage.text && 
                m.userId === newMessage.userId
             );
             
             if (index !== -1) {
                const newMessages = [...oldMessages];
                newMessages[index] = newMessage; // Swap optimistic with real
                return newMessages;
             }
             
             // Check if it already exists (e.g. from a refetch race condition)
             if (oldMessages.some(m => m.id === newMessage.id)) return oldMessages;
             
             return [...oldMessages, newMessage];
          }
        );

        // If the new message is from another user, mark it as read immediately
        if (newMessage.userId !== user?.id) {
          markMessagesRead(activeChannelId);
        }
      }
    };

    const handleDeleteMessage = ({ messageId }: { messageId: string }) => {
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, activeChannelId], (old) => {
        return old ? old.filter(m => m.id !== messageId) : [];
      });
    };

    const handlePinMessage = (rawMessage: BackendMessage) => {
      const updatedMessage = mapMessageFromBackend(rawMessage);
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, activeChannelId], (old) => {
        return old ? old.map(m => m.id === updatedMessage.id ? updatedMessage : m) : [];
      });
    };

    const handleReactMessage = (rawMessage: BackendMessage) => {
      const updatedMessage = mapMessageFromBackend(rawMessage);
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, activeChannelId], (old) => {
        return old ? old.map(m => m.id === updatedMessage.id ? updatedMessage : m) : [];
      });
    };

    const handleMessageSeen = ({ channelId, userId, messageIds }: { channelId: string; userId: string; messageIds: string[] }) => {
      if (channelId === activeChannelId) {
        queryClient.setQueryData<ChatMessage[]>(
          ["chat", "messages", teamId, activeChannelId],
          (oldMessages) => {
            if (!oldMessages) return [];
            return oldMessages.map((m) => {
              if (messageIds.includes(m.id)) {
                const readByUserIds = m.readByUserIds || [];
                if (!readByUserIds.includes(userId)) {
                  return {
                    ...m,
                    readByUserIds: [...readByUserIds, userId],
                  };
                }
              }
              return m;
            });
          }
        );
      }
    };

    socket.on("chat:message", handleNewMessage);
    socket.on("message:delete", handleDeleteMessage);
    socket.on("message:pin", handlePinMessage);
    socket.on("message:react", handleReactMessage);
    socket.on("message:seen", handleMessageSeen);
    return () => {
      socket.off("chat:message", handleNewMessage);
      socket.off("message:delete", handleDeleteMessage);
      socket.off("message:pin", handlePinMessage);
      socket.off("message:react", handleReactMessage);
      socket.off("message:seen", handleMessageSeen);
    };
  }, [socket, teamId, activeChannelId, queryClient, user, markMessagesRead]);

  const handleSendMessage = (text: string, file?: File) => {
    if (!activeChannelId) return;
    sendMessage({ content: text, replyToId: replyingTo?.id });
    setReplyingTo(null);
  };

  if (channelsError) {
    return (
      <main className="flex-1 flex flex-col bg-surface min-w-0 h-full items-center justify-center p-4">
         <div className="text-center space-y-4">
             <span className="material-symbols-outlined text-4xl text-error">error</span>
             <h3 className="text-lg font-medium text-on-surface">Failed to load chat</h3>
             <p className="text-on-surface-variant">Please refresh the page to try again.</p>
         </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-row bg-surface min-w-0 h-full overflow-hidden">
      {/* Channel switcher panel */}
      <ChatChannelPanel
        teamId={teamId}
        channels={channels || []}
        selectedChannelId={activeChannelId}
        onSelectChannel={setSelectedChannelId}
        isLoading={channelsLoading}
      />

      {/* Message area */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
      <ChatMessageList
        messages={messages}
        isLoading={messagesLoading || channelsLoading}
        channelName={isAiChannel ? "AI Assistant" : channelName}
        members={members}
        isAiChannel={isAiChannel}
        isAiTyping={isAiTyping}
        onReply={(msgId: string) => {
          if (isAiChannel) return;
          const msg = messages?.find(m => m.id === msgId);
          if (msg) setReplyingTo(msg);
        }}
        onReact={(msgId: string, emoji: string) => {
          if (isAiChannel) return;
          toggleReaction({ messageId: msgId, emoji });
        }}
        onMoreActions={(msgId: string, action: 'copy' | 'pin' | 'delete') => {
          if (action === 'copy') {
            const msg = messages?.find(m => m.id === msgId);
            if (msg) navigator.clipboard.writeText(msg.text || "");
          }
          if (isAiChannel) return;
          if (action === 'delete') deleteMessage(msgId);
          if (action === 'pin') togglePinMessage(msgId);
        }}
      />
      
      {replyingTo && (
        <div className="px-4 py-2 bg-surface-container-low border-t border-outline-variant flex justify-between items-center">
          <div className="text-sm">
            <span className="font-medium text-on-surface">Replying to {replyingTo.sender?.name || "User"}</span>
            <p className="text-on-surface-variant truncate max-w-md">{replyingTo.text}</p>
          </div>
          <button 
            className="text-on-surface-variant hover:text-on-surface"
            onClick={() => setReplyingTo(null)}
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      )}

        <ChatInputArea
          channelName={isAiChannel ? "AI Assistant" : channelName}
          onSendMessage={handleSendMessage}
          members={members}
        />
      </div>
    </main>
  );
}
