import { cn } from "@/lib/utils";

interface AIChatMessageProps {
  role: "user" | "ai";
  content: React.ReactNode;
}

export function AIChatMessage({ role, content }: AIChatMessageProps) {
  if (role === "user") {
    return (
      <div className="flex justify-end w-full">
        <div className="bg-surface-container flex items-center gap-3 px-5 py-4 rounded-2xl rounded-tr-sm shadow-sm border border-outline-variant/30 max-w-[80%]">
          <div className="font-body-md text-body-md text-on-surface whitespace-pre-wrap">
            {content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start w-full gap-4">
      <div className="w-10 h-10 bg-secondary-container rounded-full flex-shrink-0 flex items-center justify-center mt-1 border border-secondary/20 shadow-sm">
        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
      </div>
      <div className="flex flex-col gap-4 max-w-[85%]">
        <div className="bg-surface px-5 py-4 rounded-2xl rounded-tl-sm shadow-sm border border-outline-variant max-w-full">
          <div className="font-body-md text-body-md text-on-surface leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
