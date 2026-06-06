export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center p-margin-mobile bg-background select-none">
      <div className="w-full max-w-md bg-white border border-border shadow-level-2 p-6 rounded-xl space-y-6 animate-pulse">
        <div className="flex flex-col items-center space-y-3">
          <div className="h-10 w-10 bg-surface-container rounded"></div>
          <div className="h-6 w-32 bg-surface-container rounded"></div>
          <div className="h-4 w-48 bg-surface-container-low rounded"></div>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="h-4 w-20 bg-surface-container rounded"></div>
            <div className="h-10 w-full bg-surface-container-low rounded"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 w-20 bg-surface-container rounded"></div>
            <div className="h-10 w-full bg-surface-container-low rounded"></div>
          </div>
        </div>
        <div className="h-11 w-full bg-surface-container rounded"></div>
      </div>
    </div>
  );
}
