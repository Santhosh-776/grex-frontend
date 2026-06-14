"use client";

import Link from "next/link";

interface DashboardHeaderProps {
  firstName: string;
}

export function DashboardHeader({ firstName }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-end gap-md">
      <div>
        <h1 className="font-display-lg text-display-lg text-primary tracking-tight">
          Good Morning, {firstName}.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
          Here is what's happening across your workspace today.
        </p>
      </div>
      <div className="flex items-center gap-sm">
        <Link
          href="/teams"
          className="bg-surface-container-lowest text-secondary font-label-md text-label-md px-4 py-2 rounded-lg border border-outline-variant shadow-level-1 hover:bg-surface-container-low transition-colors flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">group_add</span>
          New Team
        </Link>
      </div>
    </div>
  );
}
