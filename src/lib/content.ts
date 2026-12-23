/**
 * Placeholder convention (rebuild plan): anything only Alfred can supply is
 * written as an empty string or as text containing a TODO marker. `filled()`
 * is false for both, and components skip unfilled values, so placeholders
 * never reach the rendered page. `npm run todos` lists them all.
 */
export function filled(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim() !== "" && !value.includes("{{TODO");
}

export function onlyFilled<T>(items: T[], key: (item: T) => string | undefined): T[] {
  return items.filter((item) => filled(key(item)));
}
