import { Button } from "@/components/ui/button";
export function SecurityCard() {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg space-y-lg">
      <div className="border-b border-outline-variant pb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Security & Password</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Ensure your account is using a strong, unique password.</p>
      </div>
      
      <div className="max-w-md space-y-md">
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="currentPassword">Current Password</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="currentPassword" type="password" />
        </div>
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="newPassword">New Password</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="newPassword" type="password" />
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-[12px]">Minimum 8 characters, include numbers and symbols.</p>
        </div>
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="confirmPassword">Confirm New Password</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="confirmPassword" type="password" />
        </div>
        <div className="pt-sm">
          <Button variant="unstyled" size="none" className="px-4 py-2 bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low rounded-lg font-label-md text-label-md transition-colors focus:ring-2 focus:ring-primary focus:outline-none" type="button">
            Update Password
          </Button>
        </div>
      </div>
    </section>
  );
}
