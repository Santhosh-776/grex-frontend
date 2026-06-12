import { Button } from "@/components/ui/button";

interface AIBentoCardProps {
  title: string;
  icon: string;
  content: string;
  onSend: () => void;
  onRegenerate: () => void;
}

export function AIBentoCard({ title, icon, content, onSend, onRegenerate }: AIBentoCardProps) {
  return (
    <div className="flex justify-start w-full gap-4">
      {/* Spacer for avatar alignment */}
      <div className="w-10 flex-shrink-0" />
      
      <div className="bg-surface p-5 rounded-xl border border-outline-variant shadow-sm w-full max-w-[85%] grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-full mb-1 flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-sm">{icon}</span>
          <h4 className="font-label-md text-label-md text-primary font-semibold">{title}</h4>
        </div>
        
        <div className="bg-surface-container-lowest border border-outline-variant/50 p-4 rounded-lg col-span-full">
          <p className="font-body-sm text-body-sm text-on-surface-variant font-mono text-xs whitespace-pre-wrap">
            {content}
          </p>
        </div>
        
        <div className="col-span-full flex justify-end gap-2 mt-2">
          <Button 
            variant="outline"
            className="px-4 py-2 rounded-lg font-label-md text-label-md text-on-surface-variant border-outline-variant hover:bg-surface-container-low transition-colors"
            onClick={onRegenerate}
          >
            Regenerate
          </Button>
          <Button 
            className="px-4 py-2 rounded-lg font-label-md text-label-md bg-primary text-on-primary shadow-sm hover:bg-primary/90 transition-colors flex items-center gap-2"
            onClick={onSend}
          >
            <span className="material-symbols-outlined text-sm">send</span>
            Send to Leads
          </Button>
        </div>
      </div>
    </div>
  );
}
