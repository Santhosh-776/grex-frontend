"use client";

import { useState } from "react";
import { Task, TaskStatus } from "@/types";
import { TaskCard } from "./task-card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useUpdateTaskStatus } from "@/hooks/use-tasks";

interface KanbanColumnProps {
  title: string;
  status: TaskStatus;
  teamId: string;
  tasks: Task[];
  colorClass: string;
  icon?: string;
  isDoneColumn?: boolean;
  onAddTaskClick?: () => void;
  onEditTaskClick?: (task: Task) => void;
}

export function KanbanColumn({
  title,
  status,
  teamId,
  tasks,
  colorClass,
  icon,
  isDoneColumn,
  onAddTaskClick,
  onEditTaskClick,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const updateStatusMutation = useUpdateTaskStatus(teamId);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData("text/plain");
    if (taskId) {
      updateStatusMutation.mutate({ taskId, status });
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "w-80 shrink-0 flex flex-col gap-sm bg-surface rounded-xl border border-outline-variant p-sm max-h-full transition-all duration-200",
        isDoneColumn && "opacity-70 hover:opacity-100 transition-opacity",
        isDragOver && "bg-surface-container-high border-primary/50 shadow-md ring-2 ring-primary/20 scale-[1.01]"
      )}
    >
      <div className="flex items-center justify-between px-1 mb-1 select-none">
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
      <div className="flex-1 flex flex-col gap-sm overflow-y-auto pr-1 pb-1 kanban-scroll min-h-[150px]">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEditClick={onEditTaskClick} />
        ))}
      </div>
      {!isDoneColumn && (
        <Button
          variant="unstyled"
          size="none"
          onClick={onAddTaskClick}
          className="w-full mt-2 py-2 flex items-center justify-center gap-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest rounded-lg font-label-md text-label-md transition-colors border border-transparent hover:border-outline-variant"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Task
        </Button>
      )}
    </div>
  );
}
