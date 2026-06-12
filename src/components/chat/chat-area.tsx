"use client";

import Image from "next/image";
import { useChannelMessages, useChannelDetails } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";

interface ChatAreaProps {
  channelId: string;
}

export function ChatArea({ channelId }: ChatAreaProps) {
  const { data: messages, isLoading: messagesLoading } = useChannelMessages(channelId);
  const { data: details } = useChannelDetails(channelId);
  const channelName = details?.channel?.name || channelId;

  return (
    <main className="flex-1 flex flex-col bg-surface min-w-0 h-full">
      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-md space-y-lg custom-scrollbar">
        {messagesLoading ? (
          <div className="animate-pulse space-y-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high"></div>
              <div className="flex-1 space-y-2">
                <div className="w-32 h-4 bg-surface-container-high rounded"></div>
                <div className="w-full h-16 bg-surface-container-high rounded"></div>
              </div>
            </div>
          </div>
        ) : !messages || messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] mb-2 opacity-50">forum</span>
            <p className="font-body-lg">This is the start of the #{channelName} channel.</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id}>
              {message.dateSeparator && (
                <div className="flex items-center justify-center my-md">
                  <div className="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-3 py-1 rounded-full border border-outline-variant">
                    {message.dateSeparator}
                  </div>
                </div>
              )}
              <div className="flex gap-sm group">
                {/* Normally we'd get the user from a user lookup, but for mock we'll use a placeholder or assume the details exist in the mock members if we passed them */}
                <Image
                  src={details?.members.find(m => m.id === message.userId)?.avatarUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuDhcU1E8CCeTbcc-7xI1ffhO9__eSarSVzamNzW1Z3JCxl9Y7V8KlT1xwPcAyNqswWl8v7yh7kmuqEHAKuK0X7JGF--cualCe7qu_e7TmxSAIWTMO6Sg1TFCSXLa1heWlp4jLNEEUc3j39UdG_ufTqOy244nfAsWA7uHGEdvkhETOgBN4DkIhyQihuNMYQbqwpMBjqDkBsKOLWh_6PKDfmXuJsKiHJxGkDPPlD6F1GmmPTtmODCb_-OstnKVZH_0soXQDX51PHQpVRk"}
                  alt="User avatar"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full mt-1 object-cover border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-label-md text-label-md font-bold text-on-surface truncate">
                      {details?.members.find(m => m.id === message.userId)?.name || "User"}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant text-xs shrink-0">
                      {message.timestamp}
                    </span>
                  </div>
                  
                  <div className="font-body-md text-body-md text-on-surface space-y-2">
                    {/* Render HTML content safely if needed, or just text. For mock, using dangerouslySetInnerHTML since we have HTML tags in mock data */}
                    <p dangerouslySetInnerHTML={{ __html: message.text }}></p>
                    
                    {message.attachment && (
                      <div className="mt-2 flex items-center gap-sm p-sm bg-surface-container-lowest border border-outline-variant rounded-lg max-w-sm hover:shadow-sm transition-shadow cursor-pointer">
                        <div className="w-10 h-10 bg-error-container rounded flex items-center justify-center text-on-error-container shrink-0">
                          <span className="material-symbols-outlined">{message.attachment.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-label-md text-label-md text-on-surface truncate">{message.attachment.name}</div>
                          <div className="font-body-sm text-body-sm text-on-surface-variant text-xs">{message.attachment.size}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {message.repliesCount && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex -space-x-2">
                         {/* Fake reply avatars */}
                        <div className="w-5 h-5 rounded-full bg-secondary-container border border-surface flex items-center justify-center text-[8px] font-bold text-on-secondary-container">AC</div>
                        <div className="w-5 h-5 rounded-full bg-primary-container border border-surface flex items-center justify-center text-[8px] font-bold text-on-primary-container">SM</div>
                      </div>
                      <Button variant="unstyled" size="none" className="font-label-sm text-label-sm text-secondary hover:text-primary flex items-center gap-1 transition-colors">
                        {message.repliesCount} replies <span className="text-on-surface-variant font-normal">Last reply today at {message.lastReplyTime}</span>
                      </Button>
                    </div>
                  )}
                </div>
                
                {/* Action Menu (Visible on hover) */}
                <div className="absolute right-8 -mt-4 bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm hidden group-hover:flex items-center px-1 py-1 z-10">
                  <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded transition-colors"><span className="material-symbols-outlined text-sm">add_reaction</span></Button>
                  <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded transition-colors"><span className="material-symbols-outlined text-sm">reply</span></Button>
                  <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded transition-colors"><span className="material-symbols-outlined text-sm">more_horiz</span></Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="p-md pt-0 bg-surface shrink-0">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <div className="flex items-center gap-1 p-2 border-b border-surface-container-highest bg-surface-container-low rounded-t-lg">
            <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary rounded hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">format_bold</span></Button>
            <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary rounded hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">format_italic</span></Button>
            <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary rounded hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">link</span></Button>
            <div className="w-px h-4 bg-outline-variant mx-1"></div>
            <Button variant="unstyled" size="none" className="p-1 text-on-surface-variant hover:text-primary rounded hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">format_list_bulleted</span></Button>
          </div>
          <textarea 
            className="w-full bg-transparent border-none focus:ring-0 resize-none p-sm font-body-md text-body-md text-on-surface custom-scrollbar" 
            placeholder={`Message #${channelName}...`} 
            rows={2}
          ></textarea>
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-1">
              <Button variant="unstyled" size="none" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors"><span className="material-symbols-outlined text-sm">add_circle</span></Button>
              <Button variant="unstyled" size="none" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors"><span className="material-symbols-outlined text-sm">sentiment_satisfied</span></Button>
              <Button variant="unstyled" size="none" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors"><span className="material-symbols-outlined text-sm">alternate_email</span></Button>
            </div>
            <Button variant="unstyled" size="none" className="bg-primary text-on-primary px-3 py-1.5 rounded-md font-label-md flex items-center gap-1 hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-sm">send</span> Send
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
