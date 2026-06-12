"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface FileItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  metadata: string;
}

interface TeamFilesProps {
  files: FileItem[];
  onViewAll?: () => void;
}

export function TeamFiles({ files, onViewAll }: TeamFilesProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-[0_1px_2px_0_rgba(26,48,43,0.05)]">
      <div className="flex items-center justify-between mb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Recent Files</h3>
        <Button variant="unstyled" size="none" 
          onClick={onViewAll}
          className="text-secondary font-label-md hover:underline transition-colors cursor-pointer"
        >
          View All
        </Button>
      </div>
      
      {files && files.length > 0 ? (
        <div className="space-y-sm">
          {files.map(file => (
            <div 
              key={file.id}
              className="flex items-center justify-between p-sm hover:bg-surface-container-low rounded-lg transition-colors group cursor-pointer border border-transparent hover:border-outline-variant"
            >
              <div className="flex items-center gap-md overflow-hidden">
                <div className={cn("w-10 h-10 shrink-0 rounded flex items-center justify-center", file.color)}>
                  <span className="material-symbols-outlined">{file.icon}</span>
                </div>
                <div className="truncate">
                  <p className="font-label-md text-label-md text-on-surface truncate">
                    {file.name}
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {file.metadata}
                  </p>
                </div>
              </div>
              <Button variant="unstyled" size="none" className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-surface-container-highest rounded-md shrink-0">
                <span className="material-symbols-outlined text-[20px]">more_horiz</span>
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-on-surface-variant font-body-sm text-body-sm">
          No recent files to show.
        </div>
      )}
    </div>
  );
}
