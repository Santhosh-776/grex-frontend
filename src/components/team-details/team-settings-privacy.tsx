"use client";

import { useState } from "react";

export function TeamSettingsPrivacy() {
  const [isPublic, setIsPublic] = useState(true);
  const [restrictInvites, setRestrictInvites] = useState(false);

  return (
    <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 p-md shadow-[0_2px_12px_rgba(26,48,43,0.04)]">
      <h3 className="font-headline-md text-headline-md text-primary mb-xl pb-sm border-b border-outline-variant/30 text-[20px]">
        Privacy &amp; Visibility
      </h3>

      <div className="flex flex-col gap-md">
        {/* Public Team Toggle */}
        <div className="flex items-start justify-between p-4 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low/50 transition-colors">
          <div className="pr-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[20px] text-primary">public</span>
              <h4 className="font-label-md text-label-md text-on-surface font-semibold">Public Team</h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Anyone in the organization can find and request to join this team.
            </p>
          </div>
          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary transition-colors" />
          </label>
        </div>

        {/* Restrict Invites Toggle */}
        <div className="flex items-start justify-between p-4 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low/50 transition-colors">
          <div className="pr-8">
            <div className="flex items-center gap-2 mb-1">
              <span className={`material-symbols-outlined text-[20px] ${restrictInvites ? "text-primary" : "text-on-surface-variant"}`}>lock</span>
              <h4 className="font-label-md text-label-md text-on-surface font-semibold">Restrict Invites</h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Only team admins can invite new members to this workspace.
            </p>
          </div>
          {/* Toggle Switch */}
          <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
            <input
              type="checkbox"
              checked={restrictInvites}
              onChange={(e) => setRestrictInvites(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary transition-colors" />
          </label>
        </div>
      </div>
    </section>
  );
}
