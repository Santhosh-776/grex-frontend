"use client";

import { useEffect, useRef } from "react";
import { AIChatMessage } from "@/components/ai/ai-chat-message";
import { AIBentoCard } from "@/components/ai/ai-bento-card";
import { AIInput } from "@/components/ai/ai-input";

export default function AIPage() {
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, []);

  return (
    <>
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-surface-container-low via-surface-container-lowest to-surface-container-lowest opacity-70 pointer-events-none"></div>

      {/* Chat History Window */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto no-scrollbar p-lg flex flex-col items-center relative z-10 w-full scroll-smooth" 
      >
        <div className="max-w-4xl w-full flex flex-col gap-xl pb-64">
          {/* Initial Greeting Context */}
          <div className="flex flex-col items-center justify-center mt-xl mb-md text-center space-y-4">
            <div className="w-16 h-16 bg-secondary-container rounded-2xl flex items-center justify-center shadow-sm border border-secondary/20">
              <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
            </div>
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Good morning.</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
                I'm Grex Assistant. How can we optimize your workflow today?
              </p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex flex-col gap-lg w-full">
            <AIChatMessage 
              role="user" 
              content="Summarize the key takeaways from the Q3 Planning doc and draft an email to the engineering leads."
            />
            
            <AIChatMessage 
              role="ai" 
              content={
                <>
                  I've analyzed the <span className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 cursor-pointer hover:bg-primary-fixed-dim/30 rounded px-1 transition-colors">Q3 Planning - Project Titan</span> document. Here are the core takeaways:
                  
                  <ul className="mt-4 space-y-3 font-body-sm text-body-sm text-on-surface-variant list-disc pl-5 marker:text-secondary">
                    <li><strong className="text-on-surface font-medium">Resource Allocation:</strong> Shift 20% of frontend bandwidth to the new data pipeline initiative starting Aug 1st.</li>
                    <li><strong className="text-on-surface font-medium">Timeline Adjustments:</strong> The Alpha release is delayed by 2 weeks to accommodate enhanced security protocols.</li>
                    <li><strong className="text-on-surface font-medium">Blockers Identified:</strong> Waiting on finalized API schemas from the external vendor before backend integration can begin.</li>
                  </ul>
                </>
              }
            />

            <AIBentoCard 
              title="Drafted Communication"
              icon="mail"
              content={`Subject: Q3 Planning Updates - Titan Alpha Shift & Resourcing\n\nTeam,\n\nFollowing the final review of the Q3 plan, please note the following strategic adjustments:\n1. We are shifting 20% of FE resources to the data pipeline starting Aug 1.\n2. Alpha target is moved out 2 weeks for security hardening.\n3. Backend integration is paused pending vendor API schemas.\n\nLet's sync on the tactical impacts during tomorrow's standup.\n\n- [Your Name]`}
              onSend={() => alert("Sending to leads...")}
              onRegenerate={() => alert("Regenerating...")}
            />
          </div>
        </div>
      </div>

      <AIInput />
    </>
  );
}
