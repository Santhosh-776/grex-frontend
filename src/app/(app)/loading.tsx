export default function Loading() {
  return (
    <div className="max-w-[1400px] mx-auto flex flex-col gap-xl animate-pulse select-none font-sans">
      {/* Title skeleton */}
      <div className="space-y-3">
        <div className="h-14 w-96 bg-surface-container rounded-lg"></div>
        <div className="h-6 w-80 bg-surface-container-low rounded"></div>
      </div>

      {/* Bento grid mockup skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-6">
        <div className="md:col-span-4 h-64 bg-surface-container-low border border-border rounded-xl"></div>
        <div className="md:col-span-5 h-64 bg-surface-container-low border border-border rounded-xl"></div>
        <div className="md:col-span-3 h-64 bg-surface-container-low border border-border rounded-xl"></div>
      </div>

      {/* Feed list skeletons */}
      <div className="space-y-4 mt-6">
        <div className="h-8 w-48 bg-surface-container rounded"></div>
        <div className="h-20 w-full bg-surface-container-low rounded-xl"></div>
        <div className="h-20 w-full bg-surface-container-low rounded-xl"></div>
        <div className="h-20 w-full bg-surface-container-low rounded-xl"></div>
      </div>
    </div>
  );
}
