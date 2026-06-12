"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Task, TaskStatus } from "@/services/mock/tasks";
import { useUpdateTaskStatus } from "@/hooks/use-tasks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TaskCardProps {
  task: Task;
}

const statusOptions: { value: TaskStatus; label: string; colorClass: string; icon?: string }[] = [
  { value: "todo", label: "To Do", colorClass: "bg-outline" },
  { value: "in_progress", label: "In Progress", colorClass: "bg-secondary" },
  { value: "review", label: "Review", colorClass: "bg-primary-fixed-dim" },
  { value: "done", label: "Done", colorClass: "text-secondary", icon: "check_circle" },
];

export function TaskCard({ task }: TaskCardProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const updateStatusMutation = useUpdateTaskStatus(task.teamId);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStatusChange = (newStatus: TaskStatus) => {
    if (newStatus !== task.status) {
      updateStatusMutation.mutate({ taskId: task.id, status: newStatus });
    }
    setIsDropdownOpen(false);
  };

  const isDone = task.status === "done";

  return (
    <div
      className={cn(
        "bg-surface-container-lowest rounded-lg border border-outline-variant p-sm shadow-sm hover:shadow-md transition-all flex flex-col gap-3 group relative",
        task.status === "in_progress" && "border-l-4 border-l-secondary",
        isDone && "line-through text-on-surface-variant opacity-70 hover:opacity-100"
      )}
    >
      <div className="flex justify-between items-start">
        <span
          className={cn(
            "text-label-sm font-label-sm px-2 py-1 rounded w-fit",
            isDone && "no-underline opacity-60",
            task.priority === "High" && "bg-primary-container text-on-primary-container",
            task.priority === "Med" && "bg-secondary-container text-on-secondary-container",
            task.priority === "Low" && "bg-surface-container-highest text-on-surface-variant"
          )}
        >
          {task.priority}
        </span>
        <div className="relative" ref={dropdownRef}>
          <Button variant="unstyled" size="none"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="material-symbols-outlined text-[16px] text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary"
          >
            edit
          </Button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 top-6 w-40 bg-surface-container-lowest rounded-lg shadow-md border border-outline-variant z-50 py-1 flex flex-col no-underline text-left">
              {statusOptions.map((option) => (
                <Button variant="unstyled" size="none"
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-surface-container-low transition-colors text-left"
                >
                  {option.icon ? (
                    <span className={cn("material-symbols-outlined text-[14px]", option.colorClass)}>
                      {option.icon}
                    </span>
                  ) : (
                    <span className={cn("w-2 h-2 rounded-full", option.colorClass)}></span>
                  )}
                  <span
                    className={cn(
                      "font-label-md text-label-md",
                      task.status === option.value ? "text-primary font-bold" : "text-on-surface-variant"
                    )}
                  >
                    {option.label}
                  </span>
                  {task.status === option.value && (
                    <span className="material-symbols-outlined text-[16px] ml-auto text-primary">check</span>
                  )}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <p className={cn("font-body-sm text-body-sm font-medium leading-snug", !isDone && "text-on-surface")}>
        {task.title}
      </p>

      {task.status === "in_progress" && (
        <div className="flex flex-col gap-2 mt-1">
          <div className="w-full bg-surface-container-high rounded-full h-1.5">
            {/* Random progress for mock purposes */}
            <div className="bg-secondary h-1.5 rounded-full" style={{ width: "65%" }}></div>
          </div>
        </div>
      )}

      {(task.attachmentsCount || task.commentsCount) && (
        <div className="flex items-center gap-2 mt-1">
          {task.attachmentsCount && (
            <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant text-[10px] rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">attachment</span> {task.attachmentsCount}
            </span>
          )}
          {task.commentsCount && (
            <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant text-[10px] rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">chat_bubble</span> {task.commentsCount}
            </span>
          )}
        </div>
      )}

      <div className={cn("flex items-center justify-between mt-1", (task.attachmentsCount || task.commentsCount) && "pt-2 border-t border-outline-variant")}>
        <div
          className={cn(
            "flex items-center gap-1 text-[12px]",
            task.date.toLowerCase() === "today" ? "text-on-error font-medium px-1.5 py-0.5 bg-error-container rounded" : "text-on-surface-variant",
            isDone && "no-underline"
          )}
        >
          {task.date.toLowerCase() !== "today" && (
            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
          )}
          {task.date.toLowerCase() === "today" && (
            <span className="material-symbols-outlined text-[14px]">warning</span>
          )}
          {task.date}
        </div>
        
        {task.assignee && (
          task.assignee.avatarUrl ? (
            <Image
              src={task.assignee.avatarUrl}
              alt={task.assignee.initials}
              width={24}
              height={24}
              className={cn("w-6 h-6 rounded-full border border-outline-variant", isDone && "grayscale")}
            />
          ) : (
            <div
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-[10px] border border-outline-variant",
                task.assignee.bgColorClass || "bg-surface-container-highest",
                task.assignee.textColorClass || "text-on-surface-variant"
              )}
            >
              {task.assignee.initials}
            </div>
          )
        )}
      </div>
    </div>
  );
}
