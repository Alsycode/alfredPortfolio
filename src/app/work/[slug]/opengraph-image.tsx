import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { OgFrame, ogSize } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";

export const alt = "Case study by Alfred Shyam";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

/** Read at build time and cached, so the image route stays static. */
async function coverDataUrl(slug: string) {
  "use cache";
  cacheLife("max");
  const cover = await readFile(join(process.cwd(), "public", "images", "work", slug, "og.jpg"));
  return `data:image/jpeg;base64,${cover.toString("base64")}`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return new ImageResponse(<OgFrame eyebrow="Case study" title={site.name} footer={site.role} />, size);
  }
  const src = await coverDataUrl(slug);
  return new ImageResponse(
    <OgFrame
      eyebrow={`Case study · ${study.industry}`}
      title={study.client}
      sub={study.summary}
      footer={site.name}
      side={
        <div style={{ width: 430, height: "100%", display: "flex", alignItems: "center", paddingRight: 56 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={374} height={234} style={{ borderRadius: 14, border: "2px solid rgba(255,255,255,0.12)", objectFit: "cover" }} alt="" />
        </div>
      }
    />,
    size,
  );
}
