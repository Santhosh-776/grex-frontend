"use client";

import { useRecentActivity } from "@/hooks/use-dashboard";
import { Button } from "@/components/ui/button";

export function ActivityFeed() {
  const { data: activities, isLoading, isError } = useRecentActivity();

  if (isLoading) {
    return (
      <div className="mt-lg">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-md">
          Recent Activity
        </h2>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-level-1 overflow-hidden p-6 space-y-4">
           {[...Array(3)].map((_, i) => (
             <div key={i} className="flex gap-4 animate-pulse">
               <div className="w-10 h-10 rounded-full bg-surface-container-high"></div>
               <div className="flex-1 space-y-2">
                 <div className="h-4 bg-surface-container-high rounded w-3/4"></div>
                 <div className="h-3 bg-surface-container-high rounded w-1/4"></div>
               </div>
             </div>
           ))}
        </div>
      </div>
    );
  }

  if (isError || !activities) {
    return <div className="text-error mt-lg">Failed to load activity feed.</div>;
  }

  const getIconForType = (type: string) => {
    switch (type) {
      case "TASK": return "task_alt";
      case "MEETING": return "event";
      case "TEAM": return "group";
      default: return "notifications";
    }
  };

  const getBgForType = (type: string) => {
    switch (type) {
      case "TASK": return "bg-primary-container text-on-primary-container";
      case "MEETING": return "bg-secondary-container text-on-secondary-container";
      case "TEAM": return "bg-tertiary-fixed text-on-tertiary-fixed-variant";
      default: return "bg-surface-variant text-on-surface-variant";
    }
  };

  return (
    <div className="mt-lg">
      <h2 className="font-headline-lg text-headline-lg text-primary mb-md">
        Recent Activity
      </h2>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-level-1 overflow-hidden">
        {activities.map((activity) => (
          <div key={activity.id} className="p-md border-b border-surface-container last:border-0 hover:bg-[#F4F6F1] transition-colors flex gap-md items-start">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getBgForType(activity.type)}`}>
              <span className="material-symbols-outlined">{getIconForType(activity.type)}</span>
            </div>
            <div className="flex-1">
              <p className="font-body-md text-body-md text-on-surface">
                <span className="font-label-md text-label-md text-primary">
                  {activity.user.name}
                </span>{" "}
                {activity.title}{" "}
                <span className="font-label-md text-label-md text-primary cursor-pointer hover:underline">
                  {activity.description}
                </span>
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {new Date(activity.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-md text-center">
        <Button variant="unstyled" size="none" 
          onClick={() => alert("Loading more activity...")}
          className="text-secondary font-label-md text-label-md hover:text-primary transition-colors hover:underline"
        >
          Load More Activity
        </Button>
      </div>
    </div>
  );
}
