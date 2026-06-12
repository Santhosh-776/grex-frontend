"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const SUGGESTIONS = [
  { icon: "summarize", text: "Summarize my pending tasks" },
  { icon: "event", text: "Schedule a sync with the team" },
  { icon: "analytics", text: "Analyze last week's velocity", hiddenMobile: true },
];

export function AIInput() {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;
    setInput("Currently in demo mode!");
    setTimeout(() => setInput(""), 1500);
  };

  return (
    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest to-transparent pt-xl pb-lg px-lg z-20 flex flex-col items-center">
      <div className="max-w-3xl w-full flex flex-col gap-4">
        {/* AI Suggestions (Bento Style Chips) */}
        <div className="flex flex-wrap gap-2 justify-center mb-2">
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              className={`bg-surface border border-outline-variant hover:border-secondary hover:bg-secondary-container/20 text-on-surface-variant hover:text-primary font-body-sm text-body-sm px-4 py-2 rounded-full transition-all items-center gap-2 shadow-sm flex ${s.hiddenMobile ? "hidden md:flex" : ""}`}
            >
              <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
              {s.text}
            </button>
          ))}
        </div>

        {/* Main Input Field */}
        <div className="bg-surface border border-outline-variant rounded-2xl shadow-[0_8px_24px_-4px_rgba(26,48,43,0.08)] flex flex-col focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden relative">
          <textarea
            className="w-full bg-transparent border-none resize-none py-4 px-5 text-body-md font-body-md text-on-surface focus:ring-0 placeholder:text-on-surface-variant/60 min-h-[56px] max-h-[200px] outline-none overflow-y-auto"
            placeholder="Ask anything..."
            rows={1}
            style={{ fieldSizing: "content" } as React.CSSProperties}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />

          <div className="flex items-center justify-between px-3 pb-3 pt-1">
            <div className="flex items-center gap-1">
              <button
                className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors tooltip-trigger"
                title="Attach File"
              >
                <span className="material-symbols-outlined text-xl">attach_file</span>
              </button>
              <button
                className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors tooltip-trigger"
                title="Connect Data Source"
              >
                <span className="material-symbols-outlined text-xl">dataset</span>
              </button>
            </div>
            
            <Button
              className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm hover:bg-primary/90 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleSubmit}
              disabled={!input.trim()}
              variant="unstyled"
              size="none"
            >
              <span className="material-symbols-outlined text-lg">arrow_upward</span>
            </Button>
          </div>
        </div>
        <p className="text-center font-label-sm text-label-sm text-on-surface-variant/60 mt-1">
          Grex Assistant can make mistakes. Consider verifying critical information.
        </p>
      </div>
    </div>
  );
}
