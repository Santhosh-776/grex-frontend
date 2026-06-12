"use client";
import { Button } from "@/components/ui/button";

interface TeamHeaderProps {
  icon: string;
  name: string;
  description: string;
}

export function TeamHeader({ icon, name, description }: TeamHeaderProps) {
  return (
    <div className="mb-lg flex flex-col md:flex-row md:items-center justify-between gap-md">
      <div className="flex items-center gap-md">
        <div className="w-16 h-16 shrink-0 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] border border-outline-variant">
          <span className="material-symbols-outlined text-[32px]">{icon}</span>
        </div>
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">{name}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1 line-clamp-2 md:line-clamp-none">
            {description}
          </p>
        </div>
      </div>
      {/* <div className="flex gap-sm shrink-0">
        <Button variant="unstyled" size="none" className="px-4 py-2 rounded-lg border border-outline-variant text-secondary font-label-md hover:bg-surface-container-low transition-colors whitespace-nowrap cursor-pointer">
          Edit Team
        </Button>
        <Button variant="unstyled" size="none" className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md hover:bg-primary-container hover:text-on-primary-container cursor-pointer transition-colors shadow-[0_1px_2px_0_rgba(26,48,43,0.05)] whitespace-nowrap">
          Share
        </Button>
      </div> */}
    </div>
  );
}
