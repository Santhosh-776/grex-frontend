"use client";

import { Button } from "@/components/ui/button";
import { DashboardOverviewResponse } from "@/services/api/dashboard";

interface TasksDueTodayCardProps {
  tasks: DashboardOverviewResponse["tasksDueToday"];
}

export function TasksDueTodayCard({ tasks }: TasksDueTodayCardProps) {
  return (
    <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
      <div className="flex items-center justify-between mb-md">
        <h2 className="font-headline-md text-headline-md text-primary">Tasks Due Today</h2>
      </div>
      <div className="flex-1 flex flex-col gap-2">
        {tasks.length === 0 ? (
          <div className="text-body-sm text-on-surface-variant italic py-4 text-center">
            No tasks due soon. Relax!
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F4F6F1] transition-colors border-b border-surface-container last:border-0 cursor-pointer group"
            >
              <div className="flex-1">
                <div className="font-label-md text-label-md text-primary">{task.title}</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {task.teamName}
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded font-label-sm text-label-sm ${task.priority === "HIGH"
                  ? "bg-error-container text-on-error-container"
                  : task.priority === "MEDIUM"
                    ? "bg-surface-container-high text-on-surface-variant"
                    : "bg-secondary-container text-on-secondary-container"
                  }`}
              >
                {task.priority === "HIGH" ? "High" : task.priority === "MEDIUM" ? "Medium" : "Low"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
