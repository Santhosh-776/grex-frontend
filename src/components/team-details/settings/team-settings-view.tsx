"use client";

import { useState } from "react";
import { useTeamDetails } from "@/hooks/use-teams";
import { TeamSettingsForm } from "./team-settings-form";
import { TeamSettingsDangerZone } from "./team-settings-danger-zone";
import { TeamSettingsPrivacy } from "./team-settings-privacy";
import { TeamSettingsSkeleton } from "@/components/skeletons/team-settings-skeleton";
import { Button } from "@/components/ui/button";

interface TeamSettingsViewProps {
  teamId: string;
}

type SettingsSection = "general" | "danger";

export function TeamSettingsView({ teamId }: TeamSettingsViewProps) {
  const { data: team, isLoading, isError } = useTeamDetails(teamId);
  const [activeSection, setActiveSection] = useState<SettingsSection>("general");

  if (isLoading) {
    return <TeamSettingsSkeleton />;
  }

  if (isError || !team) {
    return (
      <div className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm min-h-[300px] flex items-center justify-center">
        <p className="text-error font-body-md">Failed to load team settings.</p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-md">
      {/* ── Left Column: Nav + Stats ── */}
      <div className="flex flex-col gap-md">
        {/* Section Navigation */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-2 shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          <nav className="flex flex-col gap-1">
            <Button variant="unstyled" size="none"
              onClick={() => setActiveSection("general")}
              className={`w-full px-4 py-2.5 rounded-lg font-label-md text-label-md flex items-center justify-between transition-all text-left ${activeSection === "general"
                  ? "bg-surface-container-low text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
            >
              <span>General Information</span>
              {activeSection === "general" && (
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              )}
            </Button>

            <Button variant="unstyled" size="none"
              onClick={() => setActiveSection("danger")}
              className={`w-full px-4 py-2.5 rounded-lg font-label-md text-label-md flex items-center justify-between transition-all mt-4 text-left ${activeSection === "danger"
                  ? "bg-error-container/20 text-error font-semibold border-l-2 border-error"
                  : "text-error hover:bg-error-container/10"
                }`}
            >
              <span>Danger Zone</span>
              {activeSection === "danger" && (
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              )}
            </Button>
          </nav>
        </div>

        {/* Team Stats Card */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
          <div className="flex items-center gap-sm mb-4">
            <span className="material-symbols-outlined text-primary">info</span>
            <h3 className="font-headline-md text-headline-md text-primary text-[18px]">Team Stats</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Members</p>
              <p className="font-headline-lg text-headline-lg text-primary mt-1">{team._count?.members ?? 0}</p>
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Tasks</p>
              <p className="font-headline-lg text-headline-lg text-primary mt-1">{team._count?.tasks ?? 0}</p>
            </div>
            <div className="col-span-2">
              <p className="font-label-sm text-label-sm text-on-surface-variant">Created</p>
              <p className="font-body-md text-body-md text-on-surface mt-1">
                {new Date(team.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Column: Settings Content ── */}
      <div className="lg:col-span-2 flex flex-col gap-md">
        {activeSection === "general" && (
          <>
            <TeamSettingsForm team={team} />
            <TeamSettingsPrivacy />
          </>
        )}

        {activeSection === "danger" && (
          <TeamSettingsDangerZone team={team} />
        )}
      </div>
    </div>
  );
}
