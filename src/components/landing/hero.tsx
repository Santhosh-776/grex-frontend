import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-secondary-container/20 blur-3xl rounded-full mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-fixed-dim/20 blur-3xl rounded-full mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
        <h1 className="text-display-lg text-primary max-w-4xl mx-auto mb-6">
          Collaborate with Purpose.
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
          The all-in-one workspace designed for students and professionals.
          Manage tasks, teams, and meetings in one fresh, focused environment.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-sm">
          <Link
            href="/signup"
            className="w-full sm:w-auto text-center bg-primary text-surface-dim font-sans text-label-md px-8 py-4 rounded-lg hover:bg-primary-container transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Get Started for Free
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto text-center border border-outline text-on-surface font-sans text-label-md px-8 py-4 rounded-lg hover:bg-surface-container-low transition-colors"
          >
            See How It Works
          </Link>
        </div>

        {/* Dashboard Preview Abstract */}
        <div className="mt-20 relative mx-auto max-w-5xl">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 top-1/2"></div>
          <div className="glass-panel rounded-xl shadow-level-2 border border-outline-variant/50 overflow-hidden transform perspective-1000">
            <div className="h-10 bg-surface-container-lowest border-b border-outline-variant/50 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-outline-variant"></div>
              <div className="w-3 h-3 rounded-full bg-outline-variant"></div>
              <div className="w-3 h-3 rounded-full bg-outline-variant"></div>
            </div>
            <div className="p-8 bg-surface-container-lowest grid grid-cols-12 gap-6 h-[400px]">
              <div className="col-span-3 space-y-4 text-left">
                <div className="h-8 bg-surface-container rounded w-3/4"></div>
                <div className="h-4 bg-surface-container-low rounded w-1/2"></div>
                <div className="h-4 bg-surface-container-low rounded w-2/3"></div>
                <div className="h-4 bg-surface-container-low rounded w-1/2"></div>
              </div>
              <div className="col-span-9 space-y-6">
                <div className="h-12 bg-surface-container rounded-lg w-full"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-32 bg-primary-fixed-dim/20 rounded-lg border border-primary-fixed-dim/30"></div>
                  <div className="h-32 bg-secondary-container/30 rounded-lg border border-secondary-container/50"></div>
                  <div className="h-32 bg-surface-container rounded-lg border border-outline-variant/50"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
