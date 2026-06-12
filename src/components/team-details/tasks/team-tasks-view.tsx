"use client";

import { useTasks } from "@/hooks/use-tasks";
import { KanbanColumn } from "./kanban-column";
import { Button } from "@/components/ui/button";

interface TeamTasksViewProps {
  teamId: string;
}

export function TeamTasksView({ teamId }: TeamTasksViewProps) {
  const { data: tasks, isLoading, isError } = useTasks(teamId);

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

  return (
    <div className="flex flex-col h-[calc(100vh-250px)]">
      {/* Board Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter mb-lg shrink-0">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Kanban Board</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Manage active tasks and workflow.</p>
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
          <Button variant="unstyled" size="none" className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-colors shadow-md">
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Task
          </Button>
        </div>
      </div>

      {/* Kanban Board Container (Scrollable) */}
      <div className="flex-1 flex gap-gutter overflow-x-auto kanban-scroll pb-md items-start">
        <KanbanColumn title="To Do" tasks={todoTasks} colorClass="bg-outline" />
        <KanbanColumn title="In Progress" tasks={inProgressTasks} colorClass="bg-secondary" />
        <KanbanColumn title="Review" tasks={reviewTasks} colorClass="bg-primary-fixed-dim" />
        <KanbanColumn title="Done" tasks={doneTasks} colorClass="text-secondary" icon="check_circle" isDoneColumn />
      </div>
    </div>
  );
}
