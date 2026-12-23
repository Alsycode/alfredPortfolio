"use client";

import type { ReactNode } from "react";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";

export function EmailLink({
  className = "",
  location,
  children,
}: {
  className?: string;
  location: string;
  children?: ReactNode;
}) {
  return (
    <a href={`mailto:${site.email}`} className={className} onClick={() => track("email_click", { location })}>
      {children ?? site.email}
    </a>
  );
}
