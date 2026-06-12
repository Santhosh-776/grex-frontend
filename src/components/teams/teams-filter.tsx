"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const filters = ["All Active", "My Teams", "Product", "Engineering"];

export function TeamsFilter() {
  const [activeFilter, setActiveFilter] = useState("All Active");

  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-lg pb-4 border-b border-outline-variant/30">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = filter === activeFilter;
          return (
            <Button variant="unstyled" size="none"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-1.5 rounded-full font-label-sm text-label-sm border transition-colors flex items-center gap-1",
                isActive
                  ? "bg-secondary/15 text-primary border-transparent hover:border-secondary/30"
                  : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container-low"
              )}
            >
              {isActive && (
                <span className="material-symbols-outlined text-[16px]">check</span>
              )}
              {filter}
            </Button>
          );
        })}
      </div>

      <div className="w-full lg:max-w-3/4 relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
          search
        </span>
        <input
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2 font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow"
          placeholder="Search teams by name or description..."
          type="text"
        />
      </div>

      <div className="w-full lg:w-64 relative">
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
          filter_list
        </span>
        <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant rounded-lg pl-4 pr-10 py-2 font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-shadow cursor-pointer">
          <option>Sort by: Recent Activity</option>
          <option>Sort by: Name (A-Z)</option>
          <option>Sort by: Member Count</option>
        </select>
      </div>
    </div>
  );
}
