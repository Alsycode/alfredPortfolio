import { ImageResponse } from "next/og";
import { OgFrame, ogSize } from "@/lib/og";
import { site } from "@/content/site";
import { hero } from "@/content/home";

export const alt = `${site.name}, ${site.role}: ${hero.title}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgFrame eyebrow={site.name} title={hero.title} footer={`${site.role} · ${site.location} · Working worldwide`} />,
    size,
  );
}
