"use client";

export function ActivityFeed() {
  return (
    <div className="mt-lg">
      <h2 className="font-headline-lg text-headline-lg text-primary mb-md">
        Recent Activity
      </h2>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-level-1 overflow-hidden">
        {/* Feed Item */}
        <div className="p-md border-b border-surface-container last:border-0 hover:bg-[#F4F6F1] transition-colors flex gap-md items-start">
          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">edit_document</span>
          </div>
          <div className="flex-1">
            <p className="font-body-md text-body-md text-on-surface">
              <span className="font-label-md text-label-md text-primary">
                Sarah Jenkins
              </span>{" "}
              updated the document{" "}
              <span className="font-label-md text-label-md text-primary cursor-pointer hover:underline">
                Q3 Projections.pdf
              </span>
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              10 minutes ago in Finance Team
            </p>
          </div>
        </div>

        {/* Feed Item */}
        <div className="p-md border-b border-surface-container last:border-0 hover:bg-[#F4F6F1] transition-colors flex gap-md items-start">
          <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">chat_bubble</span>
          </div>
          <div className="flex-1">
            <p className="font-body-md text-body-md text-on-surface">
              <span className="font-label-md text-label-md text-primary">
                David Chen
              </span>{" "}
              commented on your task{" "}
              <span className="font-label-md text-label-md text-primary cursor-pointer hover:underline">
                Revamp Dashboard UI
              </span>
            </p>
            <div className="bg-surface-container mt-2 p-3 rounded-lg border border-outline-variant border-l-4 border-l-secondary font-body-sm text-body-sm text-on-surface-variant italic">
              "Looks great! Just make sure the spacing aligns with our new 8px
              rhythm guidelines."
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              1 hour ago
            </p>
          </div>
        </div>

        {/* Feed Item */}
        <div className="p-md border-b border-surface-container last:border-0 hover:bg-[#F4F6F1] transition-colors flex gap-md items-start">
          <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">person_add</span>
          </div>
          <div className="flex-1">
            <p className="font-body-md text-body-md text-on-surface">
              <span className="font-label-md text-label-md text-primary">
                Elena Rodriguez
              </span>{" "}
              joined the{" "}
              <span className="font-label-md text-label-md text-primary cursor-pointer hover:underline">
                Engineering Core
              </span>{" "}
              team.
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Yesterday at 4:30 PM
            </p>
          </div>
        </div>
      </div>
      <div className="mt-md text-center">
        <button className="text-secondary font-label-md text-label-md hover:text-primary transition-colors hover:underline">
          Load More Activity
        </button>
      </div>
    </div>
  );
}
