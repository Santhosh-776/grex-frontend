import { Skeleton } from "@/components/ui/skeleton";

export function TeamOverviewSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
      {/* Left Column */}
      <div className="col-span-1 lg:col-span-8 flex flex-col gap-md">
        {/* Team About Skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg shadow-sm">
          <Skeleton className="h-6 w-32 mb-4" />
          <div className="space-y-2 mb-6">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>
          <div className="flex gap-2 mt-4">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
        
        {/* Team Files Widget Skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-16" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3 border border-surface-container-highest rounded-lg">
                <Skeleton className="w-10 h-10 shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column (Team Members) */}
      <div className="col-span-1 lg:col-span-4">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg shadow-sm h-full">
          <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-4 w-12" />
          </div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
