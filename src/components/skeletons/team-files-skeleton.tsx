import { Skeleton } from "@/components/ui/skeleton";

export function TeamFilesSkeleton() {
  return (
    <div className="max-w-6xl mx-auto bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[500px] flex flex-col">
      {/* Toolbar Skeleton */}
      <div className="p-md border-b border-outline-variant flex flex-col sm:flex-row justify-between gap-4">
        <Skeleton className="h-10 w-full sm:w-80 rounded-lg" />
        <div className="flex gap-3 w-full sm:w-auto">
          <Skeleton className="h-10 w-full sm:w-32 rounded-lg" />
          <Skeleton className="h-10 w-full sm:w-24 bg-primary/20 rounded-lg" />
        </div>
      </div>
      
      {/* Table Skeleton */}
      <div className="w-full overflow-hidden">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-12 gap-4 px-md py-4 border-b border-outline-variant">
            <Skeleton className="col-span-5 h-4 w-24" />
            <Skeleton className="col-span-2 h-4 w-16" />
            <Skeleton className="col-span-2 h-4 w-20" />
            <Skeleton className="col-span-2 h-4 w-12" />
          </div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="grid grid-cols-12 gap-4 px-md py-5 border-b border-surface-container-highest items-center">
              <div className="col-span-5 flex items-center gap-3">
                <Skeleton className="w-8 h-8 shrink-0" />
                <Skeleton className="h-4 w-48" />
              </div>
              <div className="col-span-2 flex items-center gap-2">
                <Skeleton className="w-6 h-6 rounded-full shrink-0" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="col-span-2 h-4 w-24" />
              <Skeleton className="col-span-2 h-4 w-16" />
              <Skeleton className="col-span-1 h-6 w-6 justify-self-end" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
