"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDeleteTeam } from "@/hooks/use-teams";
import { Button } from "@/components/ui/button";

interface TeamSettingsDangerZoneProps {
  team: {
    id: string;
    name: string;
  };
}

export function TeamSettingsDangerZone({ team }: TeamSettingsDangerZoneProps) {
  const [confirmName, setConfirmName] = useState("");
  const router = useRouter();
  const deleteMutation = useDeleteTeam();

  const handleDelete = () => {
    if (confirmName !== team.name) return;
    deleteMutation.mutate(team.id, {
      onSuccess: () => router.push("/teams"),
    });
  };

  const isMatched = confirmName === team.name;

  return (
    <section className="bg-surface-container-lowest rounded-xl border border-error/30 p-md shadow-[0_2px_12px_rgba(186,26,26,0.04)]">
      {/* Title */}
      <h3 className="font-headline-md text-headline-md text-error mb-xl pb-sm border-b border-error/10 text-[20px]">
        Danger Zone
      </h3>

      {/* Warning Banner */}
      <div className="bg-error-container/10 border border-error/20 rounded-lg p-4 mb-xl flex gap-4 items-start">
        <span className="material-symbols-outlined text-error shrink-0">warning</span>
        <div>
          <h4 className="font-label-md text-label-md text-error font-bold mb-1">
            Delete this team
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Once you delete a team, there is no going back. This action is permanent and will
            immediately remove all associated projects, tasks, files, and member access. Please
            be certain.
          </p>
        </div>
      </div>

      {/* Confirmation Input */}
      <div className="flex flex-col gap-4 mb-xl">
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-1">
            To confirm, type the team name{" "}
            <span className="font-bold">{team.name}</span>
          </label>
          <input
            type="text"
            value={confirmName}
            onChange={(e) => setConfirmName(e.target.value)}
            disabled={deleteMutation.isPending}
            placeholder={team.name}
            className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-lg px-3 py-2 text-body-md font-body-md text-on-surface focus:border-error focus:ring-1 focus:ring-error outline-none transition-shadow"
          />
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-end">
        <Button variant="unstyled" size="none"
          onClick={handleDelete}
          disabled={!isMatched || deleteMutation.isPending}
          className="bg-error text-on-error font-label-md text-label-md px-6 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {deleteMutation.isPending && (
            <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
          )}
          {deleteMutation.isPending ? "Deleting..." : "Delete Team"}
        </Button>
      </div>
    </section>
  );
}
