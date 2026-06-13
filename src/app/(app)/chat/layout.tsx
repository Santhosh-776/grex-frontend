import { ReactNode } from "react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";

export default function ChatLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 h-[calc(100vh-64px)] w-full overflow-hidden bg-surface">
      <ChatSidebar />
      {children}
    </div>
  );
}
