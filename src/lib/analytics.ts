// Thin wrapper over whichever analytics script is configured (Plausible by
// default; GA4's gtag also works). Safe to call when none is loaded.
export type AnalyticsEvent = "book_call_click" | "contact_submit" | "email_click" | "case_study_view";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    gtag?: (command: "event", event: string, params?: Props) => void;
  }
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  window.plausible?.(event, props ? { props } : undefined);
  window.gtag?.("event", event, props);
}
