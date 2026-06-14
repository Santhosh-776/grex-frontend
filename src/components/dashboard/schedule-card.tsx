"use client";

export function ScheduleCard() {
  return (
    <div className="md:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col">
      <div className="flex items-center justify-between mb-md">
        <h2 className="font-headline-md text-headline-md text-primary">Schedule</h2>
      </div>
      <div className="relative pl-6 border-l-2 border-surface-container-high flex flex-col gap-md mt-2">
        {/* Meeting Node */}
        <div className="relative">
          <div className="absolute -left-[31px] top-1 w-3 h-3 bg-primary rounded-full border-2 border-surface-container-lowest"></div>
          <div className="font-label-md text-label-md text-primary">10:00 AM</div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">Design Sync</div>
          <div className="flex items-center gap-1 mt-1 text-secondary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[14px]">videocam</span> Zoom
          </div>
        </div>

        {/* Meeting Node */}
        <div className="relative">
          <div className="absolute -left-[31px] top-1 w-3 h-3 bg-surface-container-high rounded-full border-2 border-surface-container-lowest"></div>
          <div className="font-label-md text-label-md text-primary">1:30 PM</div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">All-Hands Prep</div>
          <div className="flex items-center gap-1 mt-1 text-secondary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[14px]">meeting_room</span> Room 4B
          </div>
        </div>

        {/* Meeting Node */}
        <div className="relative">
          <div className="absolute -left-[31px] top-1 w-3 h-3 bg-surface-container-high rounded-full border-2 border-surface-container-lowest"></div>
          <div className="font-label-md text-label-md text-primary">4:00 PM</div>
          <div className="font-body-sm text-body-sm text-on-surface-variant">Client Presentation</div>
        </div>
      </div>
    </div>
  );
}
