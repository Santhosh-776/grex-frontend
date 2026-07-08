"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChatEmojiPicker } from "./chat-emoji-picker";
import { ChatFileUpload } from "./chat-file-upload";
import { ChatMember } from "@/services/mock/chat";
import { cn } from "@/lib/utils";

interface ChatInputAreaProps {
  channelName: string;
  onSendMessage: (text: string, file?: File) => void;
  members?: ChatMember[];
}

export function ChatInputArea({ channelName, onSendMessage, members = [] }: ChatInputAreaProps) {
  const [text, setText] = React.useState("");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  // Suggestion dropdown states
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [suggestionFilter, setSuggestionFilter] = React.useState("");
  const [activeSuggestionIndex, setActiveSuggestionIndex] = React.useState(0);
  const [mentionStartIndex, setMentionStartIndex] = React.useState(-1);

  // Filter members matching query
  const filteredMembers = React.useMemo(() => {
    if (!suggestionFilter) return members;
    return members.filter((m) =>
      m.name.toLowerCase().includes(suggestionFilter.toLowerCase())
    );
  }, [members, suggestionFilter]);

  // Track cursor and text state to trigger suggestions
  const checkMention = (val: string, selectionEnd: number) => {
    const textBeforeCursor = val.substring(0, selectionEnd);
    const lastAtOffset = textBeforeCursor.lastIndexOf("@");

    if (lastAtOffset !== -1) {
      const query = textBeforeCursor.substring(lastAtOffset + 1);
      const isStart = lastAtOffset === 0 || /\s/.test(textBeforeCursor.charAt(lastAtOffset - 1));
      const hasSpaces = /\s/.test(query);

      if (isStart && !hasSpaces) {
        setShowSuggestions(true);
        setSuggestionFilter(query);
        setMentionStartIndex(lastAtOffset);
        setActiveSuggestionIndex(0);
        return;
      }
    }

    setShowSuggestions(false);
    setMentionStartIndex(-1);
  };

  // Complete mention in textarea
  const handleSelectMention = (member: ChatMember) => {
    const textarea = textareaRef.current;
    if (!textarea || mentionStartIndex === -1) return;

    const mentionText = `@${member.name} `;
    const newText =
      text.substring(0, mentionStartIndex) +
      mentionText +
      text.substring(textarea.selectionEnd);

    setText(newText);
    setShowSuggestions(false);
    setMentionStartIndex(-1);

    const newCursorPos = mentionStartIndex + mentionText.length;
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleSend = () => {
    if (!text.trim() && !selectedFile) return;
    onSendMessage(text, selectedFile || undefined);
    setText("");
    setSelectedFile(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  // Keyboard navigation within suggestions
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showSuggestions && filteredMembers.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveSuggestionIndex((prev) => (prev + 1) % filteredMembers.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveSuggestionIndex((prev) => (prev - 1 + filteredMembers.length) % filteredMembers.length);
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        handleSelectMention(filteredMembers[activeSuggestionIndex]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setShowSuggestions(false);
        return;
      }
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSelectEmoji = (emoji: string) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      setText((prev) => prev + emoji);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newText = text.substring(0, start) + emoji + text.substring(end);
    setText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + emoji.length, start + emoji.length);
    }, 0);
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  // Dismiss suggestions if clicked outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowSuggestions(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Auto-grow height function
  React.useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, [text]);

  return (
    <div className="p-md pt-0 bg-surface shrink-0">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col relative">
        {/* Suggestion Dropdown */}
        {showSuggestions && filteredMembers.length > 0 && (
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-[calc(100%+8px)] left-0 w-full max-w-[320px] bg-surface-container-low border border-outline-variant/60 rounded-xl shadow-lg max-h-56 overflow-y-auto z-50 flex flex-col p-1.5 backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-150"
          >
            <div className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider px-2 py-1 select-none border-b border-outline-variant/20 mb-1">
              Mentions
            </div>
            {filteredMembers.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                onClick={() => handleSelectMention(member)}
                onMouseEnter={() => setActiveSuggestionIndex(idx)}
                className={cn(
                  "flex items-center gap-3 w-full text-left px-2.5 py-2 text-sm rounded-lg transition-all duration-150 cursor-pointer select-none",
                  idx === activeSuggestionIndex 
                    ? "bg-primary text-on-primary font-medium shadow-sm scale-[1.01]" 
                    : "text-on-surface hover:bg-surface-container-high"
                )}
              >
                {member.avatarUrl ? (
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    className="w-6 h-6 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[18px]",
                    idx === activeSuggestionIndex ? "bg-primary-container/20 text-on-primary" : "bg-surface-container-highest text-on-surface-variant"
                  )}>
                    <span className="material-symbols-outlined text-[18px]">account_circle</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{member.name}</div>
                  {member.role && (
                    <div className={cn(
                      "text-[10px] truncate leading-tight mt-0.5",
                      idx === activeSuggestionIndex ? "text-on-primary/70" : "text-on-surface-variant/70"
                    )}>
                      {member.role}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {selectedFile && (
          <div className="flex items-center gap-sm p-sm m-sm bg-surface-container-low border border-outline-variant rounded-md max-w-sm">
            <div className="w-8 h-8 bg-error-container rounded flex items-center justify-center text-on-error-container shrink-0">
              <span className="material-symbols-outlined text-sm">description</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-label-sm text-label-sm text-on-surface truncate">{selectedFile.name}</div>
              <div className="font-body-sm text-body-sm text-on-surface-variant text-xs">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </div>
            </div>
            <Button
              variant="unstyled"
              size="none"
              type="button"
              onClick={handleRemoveFile}
              className="p-1 hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center text-on-surface-variant hover:text-error"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </Button>
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => {
            const val = e.target.value;
            setText(val);
            checkMention(val, e.target.selectionEnd);
          }}
          onSelect={(e) => {
            const target = e.target as HTMLTextAreaElement;
            checkMention(target.value, target.selectionEnd);
          }}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent resize-none p-sm font-body-md text-body-md text-on-surface custom-scrollbar focus:outline-none"
          placeholder={`Message #${channelName}...`}
          rows={1}
          style={{ minHeight: "44px" }}
        />
        <div className="flex items-center justify-between p-2 border-t border-outline-variant/30">
          <div className="flex items-center gap-1">
            <ChatFileUpload onFileSelect={handleFileSelect} />
            <ChatEmojiPicker onSelectEmoji={handleSelectEmoji} />
          </div>
          <Button
            variant="unstyled"
            size="none"
            onClick={handleSend}
            disabled={!text.trim() && !selectedFile}
            className="bg-primary text-on-primary px-3 py-1.5 rounded-md font-label-md flex items-center gap-1 hover:opacity-90 disabled:opacity-50 disabled:pointer-events-none transition-opacity cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">send</span> Send
          </Button>
        </div>
      </div>
    </div>
  );
}
