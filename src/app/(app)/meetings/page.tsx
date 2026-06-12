export default function MeetingsPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center border-2 border-dashed border-outline-variant rounded-xl bg-surface-container-lowest shadow-sm p-8">
      <span className="material-symbols-outlined text-[64px] text-on-surface-variant opacity-50 mb-4">
        video_call
      </span>
      <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">
        Meetings
      </h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant">
        This feature is currently under development. Soon you'll be able to schedule, join, and manage your team meetings directly from here!
      </p>
      <div className="mt-8">
        <span className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full font-label-md text-label-md shadow-sm">
          Coming Soon
        </span>
      </div>
    </div>
  );
}
