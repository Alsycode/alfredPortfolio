import Image from "next/image";
import type { Img } from "@/content/types";

export function BrowserFrame({
  image,
  url,
  sizes,
  priority = false,
  className = "",
}: {
  image: Img;
  url?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const host = url ? new URL(url).hostname.replace(/^www\./, "") : undefined;
  return (
    <div className={`overflow-hidden rounded-card border border-line bg-elevated shadow-[0_1px_0_var(--border),0_24px_48px_-24px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-fg/15" />
        <span className="size-2.5 rounded-full bg-fg/15" />
        <span className="size-2.5 rounded-full bg-fg/15" />
        {host && <span className="ml-3 truncate rounded-full bg-fg/5 px-3 py-0.5 font-mono text-xs text-muted">{host}</span>}
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        className="aspect-[16/10] h-auto w-full object-cover object-top"
      />
    </div>
  );
}
