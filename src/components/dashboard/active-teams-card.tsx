"use client";

import Link from "next/link";
import { DashboardOverviewResponse } from "@/services/api/dashboard";

interface ActiveTeamsCardProps {
  activeTeamsCount: number;
  recentTeams: DashboardOverviewResponse["recentTeams"];
}

export function ActiveTeamsCard({ activeTeamsCount, recentTeams }: ActiveTeamsCardProps) {
  return (
    <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-level-1 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-sm">
        <h2 className="font-headline-md text-headline-md text-primary">Active Teams</h2>
        <div className="p-2 bg-secondary-container rounded-lg text-on-secondary-container">
          <span className="material-symbols-outlined">groups</span>
        </div>
      </div>
      <div className="my-lg">
        <div className="text-[64px] leading-none font-bold text-primary tracking-tighter">
          {activeTeamsCount}
        </div>
        <p className="font-body-sm text-body-sm text-secondary mt-1 flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px]">trending_up</span>
          Joined recently
        </p>
      </div>
      <div className="flex gap-2 mt-auto">
        {/* Team Avatars */}
        <div className="flex -space-x-2">
          {recentTeams.map((team) => (
            <img
              key={team.id}
              alt={team.name}
              title={team.name}
              className="w-8 h-8 rounded-full border-2 border-surface-container-lowest object-cover"
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(team.name)}&background=random`}
            />
          ))}
          {activeTeamsCount > recentTeams.length && (
            <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant z-10">
              +{activeTeamsCount - recentTeams.length}
            </div>
          )}
        </div>
        <Link href="/teams" className="ml-auto text-primary font-label-md text-label-md hover:underline">
          View all
        </Link>
      </div>
    </div>
  );
}
