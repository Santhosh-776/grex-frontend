"use client";

import { useState, useEffect } from "react";
import { useUpdateTeam } from "@/hooks/use-teams";
import { Button } from "@/components/ui/button";

interface TeamSettingsFormProps {
  team: {
    id: string;
    name: string;
    description?: string | null;
    shortDescription?: string | null;
    icon?: string | null;
  };
}

export function TeamSettingsForm({ team }: TeamSettingsFormProps) {
  const [name, setName] = useState(team.name);
  const [description, setDescription] = useState(team.description || "");
  const [showSaved, setShowSaved] = useState(false);

  const updateMutation = useUpdateTeam(team.id);

  // Sync state if team data changes externally
  useEffect(() => {
    setName(team.name);
    setDescription(team.description || "");
  }, [team]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(
      { name, description },
      {
        onSuccess: () => {
          setShowSaved(true);
          setTimeout(() => setShowSaved(false), 2500);
        },
      }
    );
  };

  const isChanged =
    name !== team.name || description !== (team.description || "");

  // Get initials for avatar placeholder
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
      <h3 className="font-headline-md text-headline-md text-primary mb-xl pb-sm border-b border-outline-variant/30 text-[20px]">
        Profile
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-xl mb-xl">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-sm shrink-0">
            <div className="w-24 h-24 rounded-xl bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant hover:border-primary transition-colors cursor-pointer group relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-primary">upload</span>
              </div>
              <span className="font-headline-md text-headline-md text-on-surface-variant group-hover:opacity-0 transition-opacity select-none">
                {initials}
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Change Logo</span>
          </div>

          {/* Form Fields */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1">
                Team Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-lg px-3 py-2 text-body-md font-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow"
              />
            </div>

            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-lg px-3 py-2 text-body-md font-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow resize-none"
              />
            </div>
          </div>
        </div>

        {/* Save Button Row */}
        <div className="flex items-center justify-end gap-3">
          {showSaved && (
            <span className="flex items-center gap-1 text-secondary font-label-md text-label-md animate-in fade-in slide-in-from-right-2 duration-200">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              Saved!
            </span>
          )}
          <Button variant="unstyled" size="none"
            type="submit"
            disabled={!isChanged || updateMutation.isPending}
            className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            {updateMutation.isPending && (
              <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
            )}
            Save Changes
          </Button>
        </div>
      </form>
    </section>
  );
}
