export default function Loading() {
  return (
    <div className="min-h-screen bg-background p-margin-mobile md:p-margin-desktop space-y-12 animate-pulse select-none">
      {/* Navbar skeleton */}
      <div className="h-20 w-full bg-surface-container rounded-xl"></div>
      
      {/* Hero skeleton */}
      <div className="max-w-4xl mx-auto space-y-6 pt-16 flex flex-col items-center">
        <div className="h-14 w-3/4 bg-surface-container rounded-lg"></div>
        <div className="h-6 w-2/3 bg-surface-container-low rounded"></div>
        <div className="h-6 w-1/2 bg-surface-container-low rounded"></div>
        <div className="flex gap-4 pt-6">
          <div className="h-12 w-40 bg-surface-container rounded-lg"></div>
          <div className="h-12 w-40 bg-surface-container-low rounded-lg"></div>
        </div>
      </div>
      
      {/* Features preview mock */}
      <div className="max-w-5xl mx-auto h-64 bg-surface-container-low rounded-xl"></div>
    </div>
  );
}
