import { apiClient } from "./client";
import { Channel, ChatMessage } from "../mock/chat";

function formatMessageTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
    });
}

export interface BackendMessage {
    id: string;
    channelId: string;
    userId: string;
    content: string;
    createdAt: string;
    isPinned?: boolean;
    isAiResponse?: boolean;
    replyTo?: {
        id: string;
        content: string;
        sender?: { id: string; name: string; };
    };
    reactions?: { emoji: string; userId: string; }[];
    reads?: { userId: string }[];
    sender?: {
        id: string;
        name: string;
        profileImage?: string;
    };
}

export function mapMessageFromBackend(beMessage: BackendMessage): ChatMessage {
    const reactionsMap = new Map<string, string[]>();
    if (beMessage.reactions) {
        beMessage.reactions.forEach(r => {
            if (!reactionsMap.has(r.emoji)) reactionsMap.set(r.emoji, []);
            reactionsMap.get(r.emoji)!.push(r.userId);
        });
    }

    const reactions = Array.from(reactionsMap.entries()).map(([emoji, userIds]) => ({
        emoji,
        userIds
    }));

    return {
        id: beMessage.id,
        channelId: beMessage.channelId,
        userId: beMessage.userId || beMessage.sender?.id || "system",
        text: beMessage.content,
        timestamp: formatMessageTime(beMessage.createdAt),
        isPinned: beMessage.isPinned,
        isAiResponse: beMessage.isAiResponse,
        replyTo: beMessage.replyTo ? {
            id: beMessage.replyTo.id,
            text: beMessage.replyTo.content,
            senderName: beMessage.replyTo.sender?.name || "User",
        } : undefined,
        reactions: reactions.length > 0 ? reactions : undefined,
        readByUserIds: beMessage.reads?.map(r => r.userId) || [],
        sender: beMessage.sender ? {
            name: beMessage.sender.name,
            profileImage: beMessage.sender.profileImage,
        } : undefined,
    };
}

export const chatApi = {
    getChannels: async (teamId: string): Promise<Channel[]> => {
        const { data } = await apiClient.get<{ data: any[] }>(
            `/teams/${teamId}/channels`
        );
        return data.data.map((c) => ({
            id: c.id,
            name: c.name,
            type: "public",
        }));
    },

    createChannel: async (teamId: string, name: string): Promise<Channel> => {
        const { data } = await apiClient.post<{ data: any }>(
            `/teams/${teamId}/channels`,
            { name }
        );
        return {
            id: data.data.id,
            name: data.data.name,
            type: "public",
        };
    },

    getMessages: async (
        teamId: string,
        channelId: string
    ): Promise<ChatMessage[]> => {
        const { data } = await apiClient.get<{ data: any[] }>(
            `/teams/${teamId}/channels/${channelId}/messages`
        );
        return data.data.map(mapMessageFromBackend);
    },

    sendMessage: async (
        teamId: string,
        channelId: string,
        content: string,
        replyToId?: string
    ): Promise<ChatMessage> => {
        const { data } = await apiClient.post<{ data: any }>(
            `/teams/${teamId}/channels/${channelId}/messages`,
            { content, replyToId }
        );
        return mapMessageFromBackend(data.data);
    },

    deleteMessage: async (
        teamId: string,
        channelId: string,
        messageId: string
    ): Promise<string> => {
        const { data } = await apiClient.delete<{ data: { messageId: string } }>(
            `/teams/${teamId}/channels/${channelId}/messages/${messageId}`
        );
        return data.data.messageId;
    },

    togglePinMessage: async (
        teamId: string,
        channelId: string,
        messageId: string
    ): Promise<ChatMessage> => {
        const { data } = await apiClient.patch<{ data: any }>(
            `/teams/${teamId}/channels/${channelId}/messages/${messageId}/pin`
        );
        return mapMessageFromBackend(data.data);
    },

    toggleReaction: async (
        teamId: string,
        channelId: string,
        messageId: string,
        emoji: string
    ): Promise<ChatMessage> => {
        const { data } = await apiClient.post<{ data: any }>(
            `/teams/${teamId}/channels/${channelId}/messages/${messageId}/reactions`,
            { emoji }
        );
        return mapMessageFromBackend(data.data);
    },

    markMessagesRead: async (
        teamId: string,
        channelId: string
    ): Promise<{ count: number; messageIds: string[] }> => {
        const { data } = await apiClient.post<{ data: any }>(
            `/teams/${teamId}/channels/${channelId}/messages/read`
        );
        return data.data;
    },
};
