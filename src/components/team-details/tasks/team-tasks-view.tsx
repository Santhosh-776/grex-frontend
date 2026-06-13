"use client";

import { useState, useEffect } from "react";
import { useTasks } from "@/hooks/use-tasks";
import { KanbanColumn } from "./kanban-column";
import { Button } from "@/components/ui/button";
import { TaskModal } from "./task-modal";
import { Task, TaskStatus } from "@/types";
import { useSocket } from "@/context/socket-context";
import { useQueryClient } from "@tanstack/react-query";

interface TeamTasksViewProps {
  teamId: string;
}

export function TeamTasksView({ teamId }: TeamTasksViewProps) {
  const { data: tasks, isLoading, isError } = useTasks(teamId);
  const queryClient = useQueryClient();
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const handleTaskChange = (data: any) => {
      console.log("WebSocket event [task:changed]:", data);
      queryClient.invalidateQueries({ queryKey: ["tasks", teamId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "overview"] });
    };

    socket.on("task:changed", handleTaskChange);

    return () => {
      socket.off("task:changed", handleTaskChange);
    };
  }, [socket, teamId, queryClient]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);
  const [initialStatus, setInitialStatus] = useState<TaskStatus | undefined>(undefined);

  if (isLoading) {
    return (
      <div className="w-full flex gap-md overflow-hidden opacity-50 pointer-events-none">
        <div className="w-80 h-96 bg-surface-container-high rounded-xl animate-pulse shrink-0"></div>
        <div className="w-80 h-96 bg-surface-container-high rounded-xl animate-pulse shrink-0"></div>
        <div className="w-80 h-96 bg-surface-container-high rounded-xl animate-pulse shrink-0"></div>
      </div>
    );
  }

  if (isError || !tasks) {
    return (
      <div className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[300px] flex items-center justify-center">
        <p className="text-error font-body-md">Failed to load team tasks.</p>
      </div>
    );
  }

  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "in_progress");
  const reviewTasks = tasks.filter((t) => t.status === "review");
  const doneTasks = tasks.filter((t) => t.status === "done");

  const handleCreateTaskClick = () => {
    setSelectedTask(undefined);
    setInitialStatus(undefined);
    setIsModalOpen(true);
  };

  const handleColumnAddTaskClick = (status: TaskStatus) => {
    setSelectedTask(undefined);
    setInitialStatus(status);
    setIsModalOpen(true);
  };

  const handleEditTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-[500px]">
      {/* Board Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter mb-lg shrink-0">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Kanban Board</h2>
          <div className="flex items-center gap-1.5 text-on-surface-variant mt-1">
            <span className="material-symbols-outlined text-[16px] text-secondary">info</span>
            <p className="font-body-sm text-body-sm">
              Drag and drop task cards between columns, or use the card menu options to edit/delete.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-sm">
          {/* Search */}
          <div className="relative hidden md:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-on-surface-variant">search</span>
            <input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64 transition-all"
            />
          </div>
          {/* Filter */}
          <Button variant="unstyled" size="none" className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Filter
          </Button>
          {/* New Task CTA */}
          <Button
            variant="default"
            size="none"
            onClick={handleCreateTaskClick}
            className="flex items-center gap-2 px-4 py-2 hover:bg-on-primary-fixed-variant transition-all rounded-lg"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Task
          </Button>
        </div>
      </div>

      {/* Kanban Board Container (Scrollable) */}
      <div className="flex-1 flex gap-gutter overflow-x-auto kanban-scroll pb-md items-start">
        <KanbanColumn
          title="To Do"
          status="todo"
          teamId={teamId}
          tasks={todoTasks}
          colorClass="bg-outline"
          onAddTaskClick={() => handleColumnAddTaskClick("todo")}
          onEditTaskClick={handleEditTaskClick}
        />
        <KanbanColumn
          title="In Progress"
          status="in_progress"
          teamId={teamId}
          tasks={inProgressTasks}
          colorClass="bg-secondary"
          onAddTaskClick={() => handleColumnAddTaskClick("in_progress")}
          onEditTaskClick={handleEditTaskClick}
        />
        <KanbanColumn
          title="Review"
          status="review"
          teamId={teamId}
          tasks={reviewTasks}
          colorClass="bg-primary-fixed-dim"
          onAddTaskClick={() => handleColumnAddTaskClick("review")}
          onEditTaskClick={handleEditTaskClick}
        />
        <KanbanColumn
          title="Done"
          status="done"
          teamId={teamId}
          tasks={doneTasks}
          colorClass="text-secondary"
          icon="check_circle"
          isDoneColumn
          onAddTaskClick={() => handleColumnAddTaskClick("done")}
          onEditTaskClick={handleEditTaskClick}
        />
      </div>

      {/* Task Creation / Edit Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        teamId={teamId}
        task={selectedTask}
        initialStatus={initialStatus}
      />
    </div>
  );
}
