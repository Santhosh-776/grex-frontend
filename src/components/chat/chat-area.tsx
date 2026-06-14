"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { 
  useChannelMessages, useChannelDetails, useSendMessage, useChannels,
  useDeleteMessage, useTogglePinMessage, useToggleReaction 
} from "@/hooks/use-chat";
import { ChatMessageList } from "./chat-message-list";
import { ChatInputArea } from "./chat-input-area";
import { ChatMessage } from "@/services/mock/chat";
import { useSocket } from "@/context/socket-context";
import { mapMessageFromBackend, BackendMessage } from "@/services/api/chat";

interface ChatAreaProps {
  teamId: string;
}

export function ChatArea({ teamId }: ChatAreaProps) {
  const queryClient = useQueryClient();
  const { data: channels, isLoading: channelsLoading, isError: channelsError } = useChannels(teamId);
  const defaultChannelId = channels?.[0]?.id || "";

  const { data: messages, isLoading: messagesLoading } = useChannelMessages(teamId, defaultChannelId);
  // We can eventually replace useChannelDetails to fetch team details instead
  const { data: details } = useChannelDetails(defaultChannelId);
  const { mutate: sendMessage } = useSendMessage(teamId, defaultChannelId);
  const { mutate: deleteMessage } = useDeleteMessage(teamId, defaultChannelId);
  const { mutate: togglePinMessage } = useTogglePinMessage(teamId, defaultChannelId);
  const { mutate: toggleReaction } = useToggleReaction(teamId, defaultChannelId);
  const { socket } = useSocket();
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  
  // Use the single channel name or default
  const channelName = details?.channel?.name || "Chat";
  const members = details?.members || [];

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

  // Listen for live messages
  useEffect(() => {
    if (!socket || !teamId || !defaultChannelId) return;

    const handleNewMessage = (rawMessage: BackendMessage) => {
      const newMessage = mapMessageFromBackend(rawMessage);

      // Only append if it belongs to this channel
      if (newMessage.channelId === defaultChannelId) {
        queryClient.setQueryData<ChatMessage[]>(
          ["chat", "messages", teamId, defaultChannelId],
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
      }
    };

    const handleDeleteMessage = ({ messageId }: { messageId: string }) => {
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, defaultChannelId], (old) => {
        return old ? old.filter(m => m.id !== messageId) : [];
      });
    };

    const handlePinMessage = (rawMessage: BackendMessage) => {
      const updatedMessage = mapMessageFromBackend(rawMessage);
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, defaultChannelId], (old) => {
        return old ? old.map(m => m.id === updatedMessage.id ? updatedMessage : m) : [];
      });
    };

    const handleReactMessage = (rawMessage: BackendMessage) => {
      const updatedMessage = mapMessageFromBackend(rawMessage);
      queryClient.setQueryData<ChatMessage[]>(["chat", "messages", teamId, defaultChannelId], (old) => {
        return old ? old.map(m => m.id === updatedMessage.id ? updatedMessage : m) : [];
      });
    };

    socket.on("chat:message", handleNewMessage);
    socket.on("message:delete", handleDeleteMessage);
    socket.on("message:pin", handlePinMessage);
    socket.on("message:react", handleReactMessage);
    return () => {
      socket.off("chat:message", handleNewMessage);
      socket.off("message:delete", handleDeleteMessage);
      socket.off("message:pin", handlePinMessage);
      socket.off("message:react", handleReactMessage);
    };
  }, [socket, teamId, defaultChannelId, queryClient]);

  const handleSendMessage = (text: string, file?: File) => {
    if (!defaultChannelId) return;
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
    <main className="flex-1 flex flex-col bg-surface min-w-0 h-full">
      <ChatMessageList
        messages={messages}
        isLoading={messagesLoading || channelsLoading}
        channelName={channelName}
        members={members}
        onReply={(msgId: string) => {
          const msg = messages?.find(m => m.id === msgId);
          if (msg) setReplyingTo(msg);
        }}
        onReact={(msgId: string, emoji: string) => toggleReaction({ messageId: msgId, emoji })}
        onMoreActions={(msgId: string, action: 'copy' | 'pin' | 'delete') => {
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
        channelName={channelName}
        onSendMessage={handleSendMessage}
      />
    </main>
  );
}
