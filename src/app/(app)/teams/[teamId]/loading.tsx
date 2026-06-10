export default function TeamDetailsLoading() {
  return (
    <div className="animate-pulse">
      {/* Breadcrumbs Skeleton */}
      <div className="h-4 bg-surface-container-high rounded w-48 mb-6"></div>

      {/* Header Skeleton */}
      <div className="mb-lg flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div className="flex items-center gap-md">
          <div className="w-16 h-16 rounded-xl bg-surface-container-high"></div>
          <div>
            <div className="h-8 w-64 bg-surface-container-high rounded mb-2"></div>
            <div className="h-4 w-96 max-w-full bg-surface-container-high rounded"></div>
          </div>
        </div>
        <div className="flex gap-sm">
          <div className="h-10 w-24 bg-surface-container-high rounded-lg"></div>
          <div className="h-10 w-24 bg-surface-container-high rounded-lg"></div>
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="flex border-b border-outline-variant mb-lg gap-lg">
        <div className="h-8 w-20 bg-surface-container-high rounded mb-2"></div>
        <div className="h-8 w-20 bg-surface-container-high rounded mb-2"></div>
        <div className="h-8 w-20 bg-surface-container-high rounded mb-2"></div>
      </div>

      {/* Main Content Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
        {/* Left Column */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-md">
          <div className="h-48 bg-surface-container-high rounded-xl"></div>
          <div className="h-64 bg-surface-container-high rounded-xl"></div>
        </div>

        {/* Right Column */}
        <div className="col-span-1 lg:col-span-4">
          <div className="h-96 bg-surface-container-high rounded-xl"></div>
        </div>
      </div>
    </div>
  );
}
