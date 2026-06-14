"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ChatEmojiPicker } from "./chat-emoji-picker";
import { ChatFileUpload } from "./chat-file-upload";

interface ChatInputAreaProps {
  channelName: string;
  onSendMessage: (text: string, file?: File) => void;
}

export function ChatInputArea({ channelName, onSendMessage }: ChatInputAreaProps) {
  const [text, setText] = React.useState("");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!text.trim() && !selectedFile) return;
    onSendMessage(text, selectedFile || undefined);
    setText("");
    setSelectedFile(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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

    // Reset cursor position after React update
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

  // Auto-grow height function
  React.useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, [text]);

  return (
    <div className="p-md pt-0 bg-surface shrink-0">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col">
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
          onChange={(e) => setText(e.target.value)}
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
