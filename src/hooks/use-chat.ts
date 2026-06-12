import { useQuery } from "@tanstack/react-query";
import { getChannels, getDirectMessages, getChannelMessages, getChannelDetails } from "@/services/mock/chat";

export function useChannels() {
  return useQuery({
    queryKey: ["chat", "channels"],
    queryFn: getChannels,
  });
}

export function useDirectMessages() {
  return useQuery({
    queryKey: ["chat", "dms"],
    queryFn: getDirectMessages,
  });
}

export function useChannelMessages(channelId: string) {
  return useQuery({
    queryKey: ["chat", "messages", channelId],
    queryFn: () => getChannelMessages(channelId),
    enabled: !!channelId,
  });
}

export function useChannelDetails(channelId: string) {
  return useQuery({
    queryKey: ["chat", "details", channelId],
    queryFn: () => getChannelDetails(channelId),
    enabled: !!channelId,
  });
}
