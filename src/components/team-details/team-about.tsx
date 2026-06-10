"use client";

interface TeamAboutProps {
  description: string;
  tags: string[];
}

export function TeamAbout({ description, tags }: TeamAboutProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md shadow-[0_1px_2px_0_rgba(26,48,43,0.05)]">
      <h3 className="font-headline-md text-headline-md text-primary mb-sm">About this Team</h3>
      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed whitespace-pre-wrap">
        {description}
      </p>
      
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-sm mt-md">
          {tags.map(tag => (
            <span 
              key={tag}
              className="px-3 py-1 bg-secondary-container/30 text-on-secondary-container rounded-full font-label-sm text-label-sm border border-secondary-container/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
