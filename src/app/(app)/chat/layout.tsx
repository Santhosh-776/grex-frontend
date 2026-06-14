import { ReactNode } from "react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";

export default function ChatLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 h-full w-full overflow-hidden bg-surface">
      <ChatSidebar />
      {children}
    </div>
  );
}
