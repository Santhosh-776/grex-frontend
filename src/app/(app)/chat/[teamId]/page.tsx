"use client";

import { use } from "react";
import { ChatArea } from "@/components/chat/chat-area";

export default function ChatActiveTeamPage({ params }: { params: Promise<{ teamId: string }> }) {
  const { teamId } = use(params);

  return (
    <>
      <ChatArea teamId={teamId} />
    </>
  );
}
