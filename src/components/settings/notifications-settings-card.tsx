import { ToggleSwitch } from "@/components/ui/toggle-switch";

export function NotificationsSettingsCard() {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg space-y-lg">
      <div className="border-b border-outline-variant pb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Notifications</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Decide how and when you want to be contacted.</p>
      </div>
      
      <div className="space-y-md">
        <ToggleSwitch 
          label="Email Summaries" 
          description="Receive a daily summary of team activity and tasks." 
          defaultChecked 
        />
        <hr className="border-outline-variant opacity-50" />
        <ToggleSwitch 
          label="Direct Mentions" 
          description="Get notified instantly when someone tags you in Chat." 
          defaultChecked 
        />
        <hr className="border-outline-variant opacity-50" />
        <ToggleSwitch 
          label="System Alerts" 
          description="Security and infrastructure notifications." 
        />
      </div>
    </section>
  );
}
