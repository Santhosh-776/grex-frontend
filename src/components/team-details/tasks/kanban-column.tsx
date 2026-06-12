"use client";

import { Task } from "@/services/mock/tasks";
import { TaskCard } from "./task-card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface KanbanColumnProps {
  title: string;
  tasks: Task[];
  colorClass: string;
  icon?: string; // e.g., 'check_circle' for Done
  isDoneColumn?: boolean;
}

export function KanbanColumn({ title, tasks, colorClass, icon, isDoneColumn }: KanbanColumnProps) {
  return (
    <div
      className={cn(
        "w-80 shrink-0 flex flex-col gap-sm bg-surface rounded-xl border border-outline-variant p-sm max-h-full",
        isDoneColumn && "opacity-70 hover:opacity-100 transition-opacity"
      )}
    >
      <div className="flex items-center justify-between px-1 mb-1">
        <h3 className="font-label-md text-label-md text-primary font-bold flex items-center gap-2">
          {icon ? (
            <span className={cn("material-symbols-outlined text-[16px]", colorClass)}>{icon}</span>
          ) : (
            <span className={cn("w-2 h-2 rounded-full", colorClass)}></span>
          )}
          {title}
          <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-[10px]">
            {tasks.length}
          </span>
        </h3>
        <Button variant="unstyled" size="none" className="text-on-surface-variant hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">more_horiz</span>
        </Button>
      </div>
      <div className="flex flex-col gap-sm overflow-y-auto pr-1 pb-1 kanban-scroll">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
      {!isDoneColumn && (
        <Button variant="unstyled" size="none" className="w-full mt-2 py-2 flex items-center justify-center gap-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest rounded-lg font-label-md text-label-md transition-colors border border-transparent hover:border-outline-variant">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Task
        </Button>
      )}
    </div>
  );
}
