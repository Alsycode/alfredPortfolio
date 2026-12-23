import type { ReactNode } from "react";

export const ogSize = { width: 1200, height: 630 };

const colors = { bg: "#0B0B0F", fg: "#EDEDED", muted: "#9A9AA3", accent: "#DF8908", line: "rgba(255,255,255,0.1)" };

/** Shared frame for every generated Open Graph image. */
export function OgFrame({ eyebrow, title, sub, footer, side }: { eyebrow: string; title: string; sub?: string; footer: string; side?: ReactNode }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: colors.bg, color: colors.fg, fontFamily: "sans-serif" }}>
      <div style={{ width: 12, height: "100%", background: colors.accent }} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "72px 72px 56px 72px" }}>
        <div style={{ fontSize: 28, letterSpacing: 2, color: colors.accent, textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ marginTop: 28, fontSize: side ? 64 : 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, display: "flex" }}>
          {title}
        </div>
        {sub && <div style={{ marginTop: 20, fontSize: 32, lineHeight: 1.3, color: colors.muted, display: "flex" }}>{sub}</div>}
        <div style={{ marginTop: "auto", paddingTop: 24, borderTop: `2px solid ${colors.line}`, fontSize: 26, color: colors.muted, display: "flex" }}>
          {footer}
        </div>
      </div>
      {side}
    </div>
  );
}
