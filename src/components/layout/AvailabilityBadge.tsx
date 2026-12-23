import { site } from "@/content/site";
import { filled } from "@/lib/content";

export function AvailabilityBadge({ className = "" }: { className?: string }) {
  const text = filled(site.availableFrom)
    ? `Available for new projects from ${site.availableFrom}`
    : "Available for new projects";
  return (
    <p className={`inline-flex items-center gap-2 text-sm text-muted ${className}`}>
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      {text}
    </p>
  );
}
