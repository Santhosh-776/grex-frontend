"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function DashboardOverviewSkeleton() {
  return (
    <div className="space-y-lg animate-pulse">
      {/* Welcome & Quick Actions Header Skeleton */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-md">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-10 w-64 md:w-96 rounded-lg" />
          <Skeleton className="h-6 w-48 md:w-80 rounded-md" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      {/* Bento Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Active Teams Card Skeleton */}
        <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col justify-between h-[280px]">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32 rounded" />
            <Skeleton className="h-10 w-10 rounded-lg" />
          </div>
          <div className="my-lg space-y-2">
            <Skeleton className="h-[64px] w-24 rounded-lg" />
            <Skeleton className="h-4 w-36 rounded" />
          </div>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex -space-x-2">
              <Skeleton className="w-8 h-8 rounded-full border-2 border-surface-container-lowest" />
              <Skeleton className="w-8 h-8 rounded-full border-2 border-surface-container-lowest" />
              <Skeleton className="w-8 h-8 rounded-full border-2 border-surface-container-lowest" />
            </div>
            <Skeleton className="h-4 w-16 rounded" />
          </div>
        </div>

        {/* Tasks Due Today Card Skeleton */}
        <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col h-[280px]">
          <div className="flex items-center justify-between mb-md">
            <Skeleton className="h-6 w-40 rounded" />
            <Skeleton className="h-6 w-6 rounded-full" />
          </div>
          <div className="flex-1 flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-2 border-b border-surface-container last:border-0">
                <Skeleton className="w-5 h-5 rounded" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-3/4 rounded" />
                  <Skeleton className="h-3.5 w-1/2 rounded" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Schedule Card Skeleton */}
        <div className="md:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col h-[280px]">
          <div className="flex items-center justify-between mb-md">
            <Skeleton className="h-6 w-24 rounded" />
          </div>
          <div className="relative pl-6 border-l-2 border-surface-container-high flex flex-col gap-5 mt-2 flex-1 justify-around">
            {[1, 2].map((i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[31px] top-1 w-3 h-3 bg-surface-container-high rounded-full border-2 border-surface-container-lowest"></div>
                <Skeleton className="h-4 w-20 rounded mb-1" />
                <Skeleton className="h-4 w-36 rounded mb-1" />
                <Skeleton className="h-3 w-16 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
