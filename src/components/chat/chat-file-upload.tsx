"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

interface ChatFileUploadProps {
  onFileSelect: (file: File) => void;
}

export function ChatFileUpload({ onFileSelect }: ChatFileUploadProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
      // Reset input value to allow selecting the same file again
      event.target.value = "";
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        id="chat-file-upload-input"
      />
      <Button
        variant="unstyled"
        size="none"
        type="button"
        onClick={handleButtonClick}
        className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-sm">add_circle</span>
      </Button>
    </>
  );
}
