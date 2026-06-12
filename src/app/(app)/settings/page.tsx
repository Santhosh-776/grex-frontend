"use client";

import { ProfileInfoCard } from "@/components/settings/profile-info-card";
import { NotificationsSettingsCard } from "@/components/settings/notifications-settings-card";
import { SecurityCard } from "@/components/settings/security-card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-xl pb-xl w-full">
      {/* Page Header */}
      <div className="space-y-xs">
        <h2 className="font-display-lg text-display-lg text-on-surface">Profile Settings</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Manage your personal information, preferences, and security settings.</p>
      </div>

      <form className="space-y-lg" onSubmit={(e) => e.preventDefault()}>
        <ProfileInfoCard />
        <NotificationsSettingsCard />
        <SecurityCard />

        {/* Form Actions (Sticky Bottom or Just Bottom) */}
        <div className="flex items-center justify-end gap-md pt-lg border-t border-outline-variant">
          <Button variant="unstyled" size="none" className="px-6 py-2.5 text-on-surface-variant hover:bg-surface-container-low rounded-lg font-label-md text-label-md transition-colors focus:ring-2 focus:ring-primary focus:outline-none" type="button">
            Cancel
          </Button>
          <Button variant="unstyled" size="none" className="px-6 py-2.5 bg-primary text-on-primary hover:bg-primary/90 rounded-lg font-label-md text-label-md transition-all shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:outline-none" type="submit">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
