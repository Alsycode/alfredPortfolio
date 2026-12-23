import type { CaseStudy } from "./types";

// Real client projects. Every number and quote must be real; anything not yet
// supplied is a {{TODO}} and is hidden on the site until it is filled in.

const img = (slug: string, file: string, width: number, height: number, alt: string) => ({
  src: `/images/work/${slug}/${file}`,
  width,
  height,
  alt,
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "mini-greens",
    seoDescription: "Case study: subscription e-commerce for Mini Greens, India's first microgreens brand. A search-friendly online store built by freelance developer Alfred Shyam.",
    title: "Mini Greens Company",
    summary: "Subscription e-commerce for India's first microgreens brand",
    client: "Mini Greens", // {{TODO: the live site now shows B2Greens branding; confirm the client name to use}}
    industry: "D2C food",
    location: "Bengaluru, India",
    year: "{{TODO: launch year}}",
    role: "{{TODO: e.g. Design + full-stack build}}",
    duration: "{{TODO: e.g. 6 weeks}}",
    stack: ["React"],
    liveUrl: "https://minigreenscompany.com/",
    cover: img("mini-greens", "cover.webp", 1440, 900, "minigreenscompany.com homepage: a man holding a tin of microgreen tea beside the headline A Greener You, Naturally"),
    headline: { value: "{{TODO}}", label: "{{TODO: one business result, e.g. orders via subscriptions}}" },
    results: [
      { value: "100", label: "Lighthouse SEO score", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "92", label: "Lighthouse accessibility score", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "0", label: "Cumulative layout shift", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "{{TODO}}", label: "{{TODO: orders via subscriptions}}" },
    ],
    problem: [
      "{{TODO: 2-3 short paragraphs on what Mini Greens needed and why the old setup was not working}}",
    ],
    process: [
      { phase: "Discovery", body: "{{TODO: what you learned in the first calls}}" },
      { phase: "Design", body: "{{TODO: design decisions}}" },
      {
        phase: "Build",
        body: "A React storefront for microgreens, tea bags, smoothies and juices, with weekly box plans for subscribers, a brand story page and a journal for recipes and growing notes. Every page is responsive, from the shop grid to checkout.",
      },
      { phase: "Launch", body: "{{TODO: launch and what happened after}}" },
    ],
    gallery: [
      img("mini-greens", "05.webp", 1600, 1000, "Mini Greens product page for broccoli microgreens with price, quantity selector and add-to-cart"),
      img("mini-greens", "06.webp", 1600, 1000, "Mini Greens journal page with the article Why We Set Out To Build India's First Microgreens Brand"),
      img("mini-greens", "07.webp", 1600, 1000, "Mini Greens site section on desktop"),
      img("mini-greens", "08.webp", 780, 1688, "Mini Greens on a phone"),
      img("mini-greens", "09.webp", 780, 1688, "Mini Greens mobile layout"),
    ],
    testimonial: {
      quote: "{{TODO: real client quote, 2-3 sentences with a specific result}}",
      name: "{{TODO}}",
      role: "{{TODO}}",
      company: "Mini Greens Company",
      companyUrl: "https://minigreenscompany.com/",
    },
    featured: true,
    order: 1,
  },
  {
    slug: "managed-farmlands",
    seoDescription: "Case study: a farmland marketplace connecting verified builders with buyers across India, built by Alfred Shyam, freelance React & Next.js developer.",
    title: "Managed Farmlands",
    summary: "A farmland marketplace connecting verified builders with buyers across India",
    client: "Managed Farmlands",
    industry: "Real estate",
    location: "India",
    year: "{{TODO: launch year}}",
    role: "{{TODO: e.g. Full-stack build}}",
    duration: "{{TODO}}",
    stack: ["React"],
    liveUrl: "https://managedfarmlands.com/",
    cover: img("managed-farmlands", "cover.webp", 1440, 900, "Managed Farmlands homepage: aerial view of green farmland under the headline Discover fertile farmland for a sustainable future"),
    headline: { value: "{{TODO}}", label: "{{TODO: e.g. enquiries per month}}" },
    results: [
      { value: "100", label: "Lighthouse SEO score", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "0", label: "Cumulative layout shift", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "{{TODO}}", label: "{{TODO: enquiries or organic traffic}}" },
    ],
    problem: ["{{TODO: what the marketplace needed}}"],
    process: [
      { phase: "Discovery", body: "{{TODO}}" },
      { phase: "Design", body: "{{TODO}}" },
      {
        phase: "Build",
        body: "Searchable farmland listings with featured properties, an interactive map to browse plots by location, a blog for search traffic, and a lead-enquiry flow that sends interested buyers straight to the builder.",
      },
      { phase: "Launch", body: "{{TODO}}" },
    ],
    gallery: [
      img("managed-farmlands", "02.webp", 800, 500, "Managed Farmlands listings page"),
      img("managed-farmlands", "03.webp", 800, 500, "Managed Farmlands property section"),
      img("managed-farmlands", "04.webp", 800, 500, "Managed Farmlands site section"),
    ],
    testimonial: {
      quote: "{{TODO: real client quote}}",
      name: "{{TODO}}",
      role: "{{TODO}}",
      company: "Managed Farmlands",
      companyUrl: "https://managedfarmlands.com/",
    },
    featured: true,
    order: 2,
  },
  {
    slug: "nature-kingdom-homestay",
    seoDescription: "Case study: a cinematic booking site for Nature Kingdom, a coffee-estate homestay in Chikmagalur, built by Alfred Shyam, freelance React & Next.js developer.",
    title: "Nature Kingdom Homestay",
    summary: "A cinematic booking site for a coffee-estate homestay in Chikmagalur",
    client: "Nature Kingdom",
    industry: "Hospitality",
    location: "Chikmagalur, India",
    year: "{{TODO: launch year}}",
    role: "{{TODO: e.g. Design + build}}",
    duration: "{{TODO}}",
    stack: ["React"],
    liveUrl: "https://www.naturekingdomhomestay.com/",
    cover: img("nature-kingdom-homestay", "cover.webp", 1440, 900, "Nature Kingdom Homestay homepage: a tiled-roof house in golden light under the headline Find peace, Chikmagalur awaits"),
    headline: { value: "{{TODO}}", label: "{{TODO: e.g. direct booking enquiries}}" },
    results: [
      { value: "100", label: "Lighthouse SEO score", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "96", label: "Lighthouse accessibility score", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "0", label: "Cumulative layout shift", source: "Lighthouse 12, mobile, Dec 2026" },
      { value: "{{TODO}}", label: "{{TODO: booking enquiries}}" },
    ],
    problem: ["{{TODO: what the homestay needed}}"],
    process: [
      { phase: "Discovery", body: "{{TODO}}" },
      { phase: "Design", body: "{{TODO}}" },
      {
        phase: "Build",
        body: "A scroll-driven site that tells the estate's story section by section, with curated stay packages, a booking enquiry form and one-tap WhatsApp contact for guests who prefer to chat.",
      },
      { phase: "Launch", body: "{{TODO}}" },
    ],
    gallery: [
      img("nature-kingdom-homestay", "02.webp", 800, 500, "Nature Kingdom stay packages section"),
      img("nature-kingdom-homestay", "03.webp", 800, 500, "Nature Kingdom storytelling section"),
      img("nature-kingdom-homestay", "04.webp", 800, 500, "Nature Kingdom site section"),
    ],
    testimonial: {
      quote: "{{TODO: real client quote}}",
      name: "{{TODO}}",
      role: "{{TODO}}",
      company: "Nature Kingdom Homestay",
      companyUrl: "https://www.naturekingdomhomestay.com/",
    },
    featured: true,
    order: 3,
  },
];

export const featuredCaseStudies = caseStudies.filter((c) => c.featured).sort((a, b) => a.order - b.order);

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
