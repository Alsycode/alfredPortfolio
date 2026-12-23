import Script from "next/script";

/**
 * Loads Plausible only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set (e.g. in Netlify's
 * environment variables). Without it no analytics script is loaded at all, and
 * track() calls are no-ops.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <>
      <Script defer data-domain={domain} src="https://plausible.io/js/script.outbound-links.js" strategy="afterInteractive" />
      <Script id="plausible-queue" strategy="afterInteractive">
        {"window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}"}
      </Script>
    </>
  );
}
