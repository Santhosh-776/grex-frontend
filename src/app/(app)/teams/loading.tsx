export default function TeamsLoading() {
  return (
    <>
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl animate-pulse">
        <div>
          <div className="h-10 bg-surface-container-high rounded w-48 mb-2"></div>
          <div className="h-6 bg-surface-container-high rounded w-96 max-w-full"></div>
        </div>
        <div className="h-12 bg-surface-container-high rounded w-40"></div>
      </div>

      {/* Filters & Search Toolbar Skeleton */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-lg pb-4 border-b border-outline-variant/30 animate-pulse">
        <div className="flex flex-wrap gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-8 w-24 bg-surface-container-high rounded-full"></div>
          ))}
        </div>
        <div className="w-full lg:max-w-3/4 h-10 bg-surface-container-high rounded-lg"></div>
        <div className="w-full lg:w-64 h-10 bg-surface-container-high rounded-lg"></div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter animate-pulse">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 h-64 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high"></div>
            </div>
            <div className="h-6 bg-surface-container-high rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-surface-container-high rounded w-full mb-2"></div>
            <div className="h-4 bg-surface-container-high rounded w-2/3 mb-6 flex-1"></div>
            <div className="mt-auto pt-4 border-t border-outline-variant/50">
              <div className="flex justify-between mb-4">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high border-2 border-surface-container-lowest"></div>
                  <div className="w-8 h-8 rounded-full bg-surface-container-high border-2 border-surface-container-lowest"></div>
                </div>
                <div className="w-16 h-4 bg-surface-container-high rounded"></div>
              </div>
              <div className="h-10 w-full bg-surface-container-high rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
