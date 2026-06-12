"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TeamTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = ["Overview", "Tasks", "Files", "People", "Settings"];

export function TeamTabs({ activeTab, onTabChange }: TeamTabsProps) {
  return (
    <div className="flex border-b border-outline-variant mb-lg gap-lg overflow-x-auto no-scrollbar">
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={cn(
              "pb-3 border-b-2 font-label-md text-label-md px-2 transition-colors whitespace-nowrap cursor-pointer",
              isActive
                ? "border-primary text-primary"
                : "border-transparent text-on-surface-variant hover:text-primary"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
