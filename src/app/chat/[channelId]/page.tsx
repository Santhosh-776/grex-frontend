"use client";

import { use } from "react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ChatArea } from "@/components/chat/chat-area";
import { ChatDetails } from "@/components/chat/chat-details";

export default function ChatActiveChannelPage({ params }: { params: Promise<{ channelId: string }> }) {
  const { channelId } = use(params);

  return (
    <>
      <ChatSidebar />
      <ChatArea channelId={channelId} />
      <ChatDetails channelId={channelId} />
    </>
  );
}
