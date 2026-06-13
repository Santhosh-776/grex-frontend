import { Skeleton } from "@/components/ui/skeleton";

export function DashboardOverviewSkeleton() {
  return (
    <>
      {/* Welcome & Quick Actions Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-md">
        <div>
          <Skeleton className="h-12 w-64 mb-2" />
          <Skeleton className="h-6 w-96 max-w-[80vw]" />
        </div>
        <div className="flex gap-sm w-full md:w-auto mt-4 md:mt-0">
          <Skeleton className="h-10 w-full md:w-32 rounded-lg" />
          <Skeleton className="h-10 w-full md:w-32 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-md items-stretch">
        {/* Card: Active Teams */}
        <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-sm">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-10 w-10 rounded-lg" />
          </div>
          <div className="my-lg">
            <Skeleton className="h-16 w-16 mb-2" />
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="flex gap-2 mt-auto justify-between">
            <div className="flex -space-x-2">
              <Skeleton className="h-8 w-8 rounded-full border-2 border-surface-container-lowest" />
              <Skeleton className="h-8 w-8 rounded-full border-2 border-surface-container-lowest" />
              <Skeleton className="h-8 w-8 rounded-full border-2 border-surface-container-lowest" />
            </div>
            <Skeleton className="h-4 w-16 mt-2" />
          </div>
        </div>

        {/* Card: Tasks Due Today */}
        <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
          <div className="flex items-center justify-between mb-md">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-8 w-8 rounded-md" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg border-b border-surface-container last:border-0">
                <Skeleton className="mt-0.5 w-5 h-5 rounded" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-48 mb-1 max-w-[60%]" />
                  <Skeleton className="h-4 w-24 max-w-[40%]" />
                </div>
                <Skeleton className="h-6 w-16 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Card: Upcoming Meetings (Placeholder) */}
        <div className="md:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
          <div className="flex items-center justify-between mb-md">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-8 w-8 rounded-md" />
          </div>
          <div className="flex-1 flex flex-col gap-xs justify-center items-center py-xl">
            <Skeleton className="h-12 w-12 rounded-full mb-3" />
            <Skeleton className="h-5 w-32 mb-1" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
      </div>
    </>
  );
}
