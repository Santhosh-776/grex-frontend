"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface TeamBreadcrumbsProps {
  teamName?: string;
  isLoading?: boolean;
}

export function TeamBreadcrumbs({ teamName, isLoading }: TeamBreadcrumbsProps) {
  return (
    <nav className="flex items-center text-body-sm font-body-sm text-on-surface-variant mb-4">
      <Link href="/teams" className="hover:text-primary hover:underline transition-colors">
        Teams
      </Link>
      <span className="material-symbols-outlined text-[16px] mx-2 opacity-50">chevron_right</span>
      <span className={cn("text-primary font-medium", isLoading && "animate-pulse bg-surface-container-high text-transparent rounded w-32 h-5")}>
        {isLoading ? "Loading..." : teamName}
      </span>
    </nav>
  );
}
