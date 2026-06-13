"use client";

import { use } from "react";
import { ChatArea } from "@/components/chat/chat-area";
import { ChatDetails } from "@/components/chat/chat-details";

export default function ChatActiveChannelPage({ params }: { params: Promise<{ channelId: string }> }) {
  const { channelId } = use(params);

  return (
    <>
      <ChatArea channelId={channelId} />
      <ChatDetails channelId={channelId} />
    </>
  );
}
