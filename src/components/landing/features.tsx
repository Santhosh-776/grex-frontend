export function Features() {
  return (
    <section className="py-20 bg-surface-container-lowest relative" id="features">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-16 text-left">
          <span className="inline-block px-3 py-1 bg-secondary-container/30 text-secondary font-sans text-label-sm rounded-full mb-4">
            Core Features
          </span>
          <h2 className="text-headline-lg text-primary">
            Everything you need, nothing you don't.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[300px]">
          {/* Team Management */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant p-8 relative overflow-hidden group hover:shadow-level-2 transition-all text-left">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full -translate-y-1/2 translate-x-1/4 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-4 text-[32px] fill">
                  groups
                </span>
                <h3 className="text-headline-md text-primary mb-2">
                  Team Management
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Organize your workspace with intuitive roles and permissions. Keep
                  everyone aligned and accountable.
                </p>
              </div>
            </div>
          </div>

          {/* Meeting Scheduler */}
          <div className="md:col-span-4 bg-primary-container rounded-xl p-8 relative overflow-hidden text-on-primary-container group text-left">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-on-primary mb-4 text-[32px]">
                  calendar_month
                </span>
                <h3 className="text-headline-md text-on-primary mb-2">
                  Meeting Scheduler
                </h3>
                <p className="text-body-md text-primary-fixed-dim">
                  Seamlessly coordinate across timezones without the back-and-forth.
                </p>
              </div>
            </div>
          </div>

          {/* Kanban Boards */}
          <div className="md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-8 group hover:shadow-level-2 transition-all text-left">
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-secondary mb-4 text-[32px]">
                  view_kanban
                </span>
                <h3 className="text-headline-md text-primary mb-2">
                  Kanban Boards
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Visualize workflows and track progress with effortless drag-and-drop
                  boards.
                </p>
              </div>
            </div>
          </div>

          {/* Team Chat */}
          <div className="md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-8 group hover:shadow-level-2 transition-all text-left">
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-4 text-[32px]">
                  forum
                </span>
                <h3 className="text-headline-md text-primary mb-2">
                  Team Chat
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Contextual conversations that stay neatly organized alongside your actual
                  work.
                </p>
              </div>
            </div>
          </div>

          {/* AI Assistant */}
          <div className="md:col-span-4 bg-secondary-container/20 rounded-xl border border-secondary-container p-8 group hover:shadow-level-2 transition-all text-left">
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="material-symbols-outlined text-secondary mb-4 text-[32px] fill">
                  smart_toy
                </span>
                <h3 className="text-headline-md text-primary mb-2">
                  AI Assistant
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Automate summaries, draft responses, and extract action items instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
