"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: site.timeZone,
});

/** Current time in Kochi. Renders a stable placeholder on the server. */
export function LocalTime({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={`font-mono text-sm text-muted ${className}`}>
      Kochi <span aria-hidden>·</span> <time suppressHydrationWarning>{now ?? "--:--"}</time> {site.timeZoneLabel}
    </p>
  );
}
