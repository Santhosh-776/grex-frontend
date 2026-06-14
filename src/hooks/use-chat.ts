import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { chatApi } from "@/services/api/chat";
import { getDirectMessages, getChannelDetails, ChatMessage } from "@/services/mock/chat";
import { useAuth } from "@/hooks/use-auth";

export function useChannels(teamId: string) {
  return useQuery({
    queryKey: ["chat", "channels", teamId],
    queryFn: () => chatApi.getChannels(teamId),
    enabled: !!teamId,
  });
}

// We will keep DMs mocked for now as per the scope
export function useDirectMessages() {
  return useQuery({
    queryKey: ["chat", "dms"],
    queryFn: getDirectMessages,
  });
}

export function useChannelMessages(teamId: string, channelId: string) {
  return useQuery({
    queryKey: ["chat", "messages", teamId, channelId],
    queryFn: () => chatApi.getMessages(teamId, channelId),
    enabled: !!teamId && !!channelId,
  });
}

export function useSendMessage(teamId: string, channelId: string) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: ({ content, replyToId }: { content: string, replyToId?: string }) => chatApi.sendMessage(teamId, channelId, content, replyToId),
    
    // Optimistic Update
    onMutate: async (newContent) => {
      const queryKey = ["chat", "messages", teamId, channelId];
      
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey });

      // Snapshot the previous value
      const previousMessages = queryClient.getQueryData<ChatMessage[]>(queryKey);

      // Create an optimistic message
      const optimisticMessage: ChatMessage = {
        id: `optimistic-${Date.now()}`,
        channelId,
        userId: user?.id || "system",
        text: newContent.content,
        timestamp: "Sending...",
      };

      // Optimistically update to the new value
      queryClient.setQueryData<ChatMessage[]>(queryKey, (old) => {
        return old ? [...old, optimisticMessage] : [optimisticMessage];
      });

      // Return a context object with the snapshotted value
      return { previousMessages };
    },
    
// If the mutation fails, use the context returned from onMutate to roll back
    onError: (err, newContent, context) => {
      const queryKey = ["chat", "messages", teamId, channelId];
      if (context?.previousMessages) {
        queryClient.setQueryData(queryKey, context.previousMessages);
      }
    },
  });
}

export function useDeleteMessage(teamId: string, channelId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => chatApi.deleteMessage(teamId, channelId, messageId),
    onMutate: async (messageId) => {
      const queryKey = ["chat", "messages", teamId, channelId];
      await queryClient.cancelQueries({ queryKey });
      const previousMessages = queryClient.getQueryData<ChatMessage[]>(queryKey);

      queryClient.setQueryData<ChatMessage[]>(queryKey, (old) => {
        return old ? old.filter(m => m.id !== messageId) : [];
      });

      return { previousMessages };
    },
    onError: (err, messageId, context) => {
      if (context?.previousMessages) {
        queryClient.setQueryData(["chat", "messages", teamId, channelId], context.previousMessages);
      }
    },
  });
}

export function useTogglePinMessage(teamId: string, channelId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) => chatApi.togglePinMessage(teamId, channelId, messageId),
    onMutate: async (messageId) => {
      const queryKey = ["chat", "messages", teamId, channelId];
      await queryClient.cancelQueries({ queryKey });
      const previousMessages = queryClient.getQueryData<ChatMessage[]>(queryKey);

      queryClient.setQueryData<ChatMessage[]>(queryKey, (old) => {
        return old ? old.map(m => m.id === messageId ? { ...m, isPinned: !m.isPinned } : m) : [];
      });

      return { previousMessages };
    },
    onError: (err, messageId, context) => {
      if (context?.previousMessages) {
        queryClient.setQueryData(["chat", "messages", teamId, channelId], context.previousMessages);
      }
    },
  });
}

export function useToggleReaction(teamId: string, channelId: string) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: ({ messageId, emoji }: { messageId: string, emoji: string }) => chatApi.toggleReaction(teamId, channelId, messageId, emoji),
    onMutate: async ({ messageId, emoji }) => {
      const queryKey = ["chat", "messages", teamId, channelId];
      await queryClient.cancelQueries({ queryKey });
      const previousMessages = queryClient.getQueryData<ChatMessage[]>(queryKey);

      const userId = user?.id || "system";

      queryClient.setQueryData<ChatMessage[]>(queryKey, (old) => {
        return old ? old.map(m => {
          if (m.id === messageId) {
            const reactions = m.reactions || [];
            const existingReactionIndex = reactions.findIndex(r => r.emoji === emoji);
            let newReactions = [...reactions];
            
            if (existingReactionIndex >= 0) {
              const reaction = newReactions[existingReactionIndex];
              const hasReacted = reaction.userIds.includes(userId);
              if (hasReacted) {
                const newUserIds = reaction.userIds.filter(id => id !== userId);
                if (newUserIds.length === 0) {
                  newReactions.splice(existingReactionIndex, 1);
                } else {
                  newReactions[existingReactionIndex] = { ...reaction, userIds: newUserIds };
                }
              } else {
                newReactions[existingReactionIndex] = { ...reaction, userIds: [...reaction.userIds, userId] };
              }
            } else {
              newReactions.push({ emoji, userIds: [userId] });
            }
            
            return { ...m, reactions: newReactions };
          }
          return m;
        }) : [];
      });

      return { previousMessages };
    },
    onError: (err, variables, context) => {
      if (context?.previousMessages) {
        queryClient.setQueryData(["chat", "messages", teamId, channelId], context.previousMessages);
      }
    },
  });
}

// Keeping this mocked for channel member details, etc.
export function useChannelDetails(channelId: string) {
  return useQuery({
    queryKey: ["chat", "details", channelId],
    queryFn: () => getChannelDetails(channelId),
    enabled: !!channelId,
  });
}
