"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Task, TaskStatus } from "@/types";
import { useUpdateTaskStatus, useDeleteTask } from "@/hooks/use-tasks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TaskCardProps {
  task: Task;
  onEditClick?: (task: Task) => void;
}

const statusOptions: { value: TaskStatus; label: string; colorClass: string; icon?: string }[] = [
  { value: "todo", label: "To Do", colorClass: "bg-outline" },
  { value: "in_progress", label: "In Progress", colorClass: "bg-secondary" },
  { value: "review", label: "Review", colorClass: "bg-primary-fixed-dim" },
  { value: "done", label: "Done", colorClass: "text-secondary", icon: "check_circle" },
];

export function TaskCard({ task, onEditClick }: TaskCardProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const updateStatusMutation = useUpdateTaskStatus(task.teamId);
  const deleteTaskMutation = useDeleteTask(task.teamId);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setIsConfirmingDelete(false);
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

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", task.id);
    e.dataTransfer.effectAllowed = "move";
  };

  const isDone = task.status === "done";
  const displayDate = task.date || "";

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={cn(
        "bg-surface-container-lowest rounded-lg border border-outline-variant p-sm shadow-sm hover:shadow-md transition-all flex flex-col gap-3 group relative cursor-grab active:cursor-grabbing",
        task.status === "in_progress" && "border-l-4 border-l-secondary",
        isDone && "line-through text-on-surface-variant opacity-70 hover:opacity-100"
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="material-symbols-outlined text-[16px] text-outline-variant cursor-grab select-none opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            drag_indicator
          </span>
          <span
            className={cn(
              "text-label-sm font-label-sm px-2 py-1 rounded w-fit truncate shrink-0",
              isDone && "no-underline opacity-60",
              task.priority === "High" && "bg-primary-container text-on-primary-container",
              task.priority === "Med" && "bg-secondary-container text-on-secondary-container",
              task.priority === "Low" && "bg-surface-container-highest text-on-surface-variant"
            )}
          >
            {task.priority === "Med" ? "Medium" : task.priority}
          </span>
        </div>
        <div className="relative" ref={dropdownRef}>
          <Button variant="unstyled" size="none"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="material-symbols-outlined text-[16px] text-outline-variant opacity-50 group-hover:opacity-100 transition-opacity hover:text-primary"
          >
            edit
          </Button>

          {isDropdownOpen && (
            <div className="absolute right-0 top-6 w-44 bg-surface-container-lowest rounded-lg shadow-md border border-outline-variant z-50 py-1 flex flex-col no-underline text-left overflow-hidden">
              {statusOptions.map((option) => (
                <Button variant="unstyled" size="none"
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-surface-container-low transition-colors text-left w-full"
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

              <div className="border-t border-outline-variant my-1" />

              {/* Edit Details Option */}
              {onEditClick && (
                <Button
                  variant="unstyled"
                  size="none"
                  onClick={() => {
                    onEditClick(task);
                    setIsDropdownOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-surface-container-low transition-colors text-left text-on-surface w-full"
                >
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant">edit_note</span>
                  <span className="font-label-md text-label-md">Edit Details</span>
                </Button>
              )}

              {/* Delete Task Option */}
              {!isConfirmingDelete ? (
                <Button
                  variant="unstyled"
                  size="none"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsConfirmingDelete(true);
                  }}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-error-container/20 hover:text-error transition-colors text-left text-error w-full"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                  <span className="font-label-md text-label-md">Delete Task</span>
                </Button>
              ) : (
                <Button
                  variant="unstyled"
                  size="none"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTaskMutation.mutate(task.id);
                    setIsDropdownOpen(false);
                    setIsConfirmingDelete(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 bg-error text-on-error hover:bg-error/95 transition-colors text-left w-full"
                >
                  <span className="material-symbols-outlined text-[16px]">warning</span>
                  <span className="font-label-md text-label-md font-bold">Confirm Delete?</span>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <p className={cn("font-body-sm text-body-sm font-medium leading-snug", !isDone && "text-on-surface")}>
        {task.title}
      </p>

      {task.description && (
        <p className="font-body-xs text-body-xs text-on-surface-variant line-clamp-2 -mt-1">
          {task.description}
        </p>
      )}

      {task.status === "in_progress" && (
        <div className="flex flex-col gap-2 mt-1">
          <div className="w-full bg-surface-container-high rounded-full h-1.5">
            <div className="bg-secondary h-1.5 rounded-full" style={{ width: "65%" }}></div>
          </div>
        </div>
      )}

      {(task.attachmentsCount || task.commentsCount) ? (
        <div className="flex items-center gap-2 mt-1">
          {!!task.attachmentsCount && (
            <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant text-[10px] rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">attachment</span> {task.attachmentsCount}
            </span>
          )}
          {!!task.commentsCount && (
            <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant text-[10px] rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">chat_bubble</span> {task.commentsCount}
            </span>
          )}
        </div>
      ) : null}

      <div className={cn("flex items-center justify-between mt-1", (task.attachmentsCount || task.commentsCount) && "pt-2 border-t border-outline-variant")}>
        <div
          className={cn(
            "flex items-center gap-1 text-[12px]",
            displayDate.toLowerCase() === "today" ? "text-on-error font-medium px-1.5 py-0.5 bg-error-container rounded" : "text-on-surface-variant",
            isDone && "no-underline"
          )}
        >
          {displayDate.toLowerCase() !== "today" && (
            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
          )}
          {displayDate.toLowerCase() === "today" && (
            <span className="material-symbols-outlined text-[14px]">warning</span>
          )}
          {displayDate}
        </div>

        {task.assignee && (
          task.assignee.avatarUrl ? (
            <Image
              src={task.assignee.avatarUrl}
              alt={task.assignee.initials}
              width={24}
              height={24}
              className={cn("w-6 h-6 rounded-full border border-outline-variant object-cover", isDone && "grayscale")}
            />
          ) : (
            <div
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-[10px] border border-outline-variant bg-surface-container-highest text-on-surface-variant"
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
