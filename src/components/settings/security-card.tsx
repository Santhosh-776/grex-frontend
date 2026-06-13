import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SecurityCard() {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg space-y-lg">
      <div className="border-b border-outline-variant pb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Security & Password</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Ensure your account is using a strong, unique password.</p>
      </div>

      <div className="max-w-4/5 space-y-md">
        <div className="space-y-xs">
          <Label className="text-on-surface" htmlFor="currentPassword">Current Password</Label>
          <Input className="h-11 bg-surface-container-lowest" id="currentPassword" type="password" />
        </div>
        <div className="space-y-xs">
          <Label className="text-on-surface" htmlFor="newPassword">New Password</Label>
          <Input className="h-11 bg-surface-container-lowest" id="newPassword" type="password" />
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 text-[12px]">Minimum 8 characters, include numbers and symbols.</p>
        </div>
        <div className="space-y-xs">
          <Label className="text-on-surface" htmlFor="confirmPassword">Confirm New Password</Label>
          <Input className="h-11 bg-surface-container-lowest" id="confirmPassword" type="password" />
        </div>
        <div className="pt-sm">
          <Button variant="outline" type="button">
            Update Password
          </Button>
        </div>
      </div>
    </section>
  );
}
