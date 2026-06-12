"use client";

import { ChatSidebar } from "@/components/chat/chat-sidebar";

export default function ChatEmptyStatePage() {
  return (
    <>
      <ChatSidebar />
      <main className="flex-1 flex flex-col bg-surface min-w-0 h-full items-center justify-center text-on-surface-variant">
        <span className="material-symbols-outlined text-[64px] mb-4 opacity-50">chat</span>
        <h2 className="font-headline-md text-headline-md font-bold mb-2 text-on-surface">Your Messages</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Select a channel or direct message to start chatting.</p>
      </main>
    </>
  );
}
