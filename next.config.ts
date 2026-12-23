import type { NextConfig } from "next";

// The old Vite site linked projects as /work/<index> and, after the Phase 1
// hotfix, /work/<slug>. Index order is the old projects array.
const caseStudies = ["mini-greens", "managed-farmlands", "nature-kingdom-homestay"];
const apps = ["mern-learning-management-system", "ecommerce-app", "service-connect", "next-blog-app", "hospital-admin-dashboard"];
const oldOrder = [
  "maison-levain", "oat-ember", "ember-bun", "hangr", "riverine-ai", "this-portfolio",
  "mini-greens", "managed-farmlands", "nature-kingdom-homestay",
  "mern-learning-management-system", "ecommerce-app", "service-connect", "next-blog-app", "hospital-admin-dashboard",
  "mainframe-studio", "cast-render", "portfolio-collection-26", "novaai-automation-agency",
  "studio-story-agency", "vanguard-brand-studio", "planet-jumping",
];
const destinationFor = (slug: string) =>
  caseStudies.includes(slug) ? `/work/${slug}` : slug === "this-portfolio" ? "/work" : apps.includes(slug) ? "/work#apps" : "/work#concepts";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ...oldOrder.map((slug, i) => ({ source: `/work/${i}`, destination: destinationFor(slug), permanent: true })),
      ...oldOrder
        .filter((slug) => !caseStudies.includes(slug))
        .map((slug) => ({ source: `/work/${slug}`, destination: destinationFor(slug), permanent: true })),
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
