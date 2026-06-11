import { Skeleton } from "@/components/ui/skeleton";

export function TeamSettingsSkeleton() {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-md">
      {/* Left Column: Nav + Stats */}
      <div className="flex flex-col gap-md">
        {/* Section Nav skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-2 shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          <div className="flex flex-col gap-1 p-1">
            <Skeleton className="h-10 w-full rounded-lg" />
            <div className="mt-4">
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          </div>
        </div>

        {/* Team Stats Card skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          <div className="flex items-center gap-sm mb-4">
            <Skeleton className="w-6 h-6 rounded" />
            <Skeleton className="h-5 w-24" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Skeleton className="h-3 w-14" />
              <Skeleton className="h-8 w-10" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-8 w-8" />
            </div>
            <div className="col-span-2 space-y-2">
              <Skeleton className="h-3 w-14" />
              <Skeleton className="h-5 w-28" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Forms */}
      <div className="lg:col-span-2 flex flex-col gap-md">
        {/* Profile section skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          {/* Section header */}
          <Skeleton className="h-6 w-20 mb-xl" />
          <div className="flex flex-col md:flex-row gap-xl mb-xl">
            {/* Avatar */}
            <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
            {/* Fields */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-20 w-full rounded-lg" />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>
        </div>

        {/* Privacy section skeleton */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          <Skeleton className="h-6 w-40 mb-xl" />
          <div className="flex flex-col gap-md">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="flex items-start justify-between p-4 rounded-lg border border-outline-variant/30"
              >
                <div className="space-y-2 flex-1 pr-8">
                  <div className="flex items-center gap-2">
                    <Skeleton className="w-5 h-5 rounded" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-4/5" />
                </div>
                <Skeleton className="w-11 h-6 rounded-full shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
