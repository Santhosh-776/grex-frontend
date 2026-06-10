import { Skeleton } from "@/components/ui/skeleton";

export function TeamPeopleSkeleton() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
      <Skeleton className="h-12 w-full rounded-lg mb-4" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-48 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
