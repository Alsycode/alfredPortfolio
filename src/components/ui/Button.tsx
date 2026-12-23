"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-[color-mix(in_srgb,var(--accent)_88%,white)]",
  secondary: "border border-line bg-transparent text-fg hover:border-fg/40",
  ghost: "text-fg hover:text-accent-ink",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-base",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Analytics event fired on click */
  event?: AnalyticsEvent;
  eventProps?: Record<string, string>;
};

type AsLink = Common & { href: string; type?: never; disabled?: never; onClick?: () => void };
type AsButton = Common & { href?: undefined; type?: "button" | "submit"; disabled?: boolean; onClick?: () => void };

export function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", size = "md", className = "", event, eventProps, onClick } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const handleClick = () => {
    if (event) track(event, eventProps);
    onClick?.();
  };

  if (props.href !== undefined) {
    const href = props.href;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      const newTab = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          onClick={handleClick}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} disabled={props.disabled} className={classes} onClick={handleClick}>
      {children}
    </button>
  );
}
