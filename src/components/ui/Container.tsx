import type { ComponentPropsWithoutRef, ElementType } from "react";

type Props<T extends ElementType> = {
  as?: T;
  size?: "content" | "prose";
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({ as, size = "content", className = "", ...rest }: Props<T>) {
  const Tag = as ?? "div";
  const width = size === "prose" ? "max-w-text" : "max-w-content";
  return <Tag className={`mx-auto w-full ${width} px-5 sm:px-8 ${className}`} {...rest} />;
}
