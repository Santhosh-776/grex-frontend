import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ToggleSwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export function ToggleSwitch({ label, description, className, ...props }: ToggleSwitchProps) {
  return (
    <div className={cn("flex items-center justify-between py-2", className)}>
      <div>
        {label && <h4 className="font-label-md text-label-md text-on-surface">{label}</h4>}
        {description && <p className="font-body-sm text-body-sm text-on-surface-variant">{description}</p>}
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" {...props} />
        <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-fixed rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
      </label>
    </div>
  );
}
