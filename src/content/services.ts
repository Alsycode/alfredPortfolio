export type Service = {
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  /** Starting price in USD, e.g. "$2,500". Empty = "Fixed quote after a call". */
  fromPrice: string;
  included: string[];
  notIncluded: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Marketing & e-commerce websites",
    summary: "A fast, search-friendly site that explains what you sell and makes it easy to buy or enquire.",
    deliverables: ["Design", "Next.js build", "CMS", "SEO", "Analytics"],
    timeline: "3–6 weeks",
    fromPrice: "", // {{TODO: starting price}}
    included: [
      "Page design in Figma, reviewed with you before build",
      "Next.js build, responsive from phone to desktop",
      "A CMS so you can edit text, images and products yourself",
      "Technical SEO: metadata, sitemap, structured data, redirects",
      "Analytics with your key conversions tracked",
      "30 days of post-launch support",
    ],
    notIncluded: ["Copywriting and photography (I can recommend people)", "Paid ads management", "Domain and hosting fees"],
    faq: [
      {
        q: "Can I update the site myself after launch?",
        a: "Yes. Content lives in a CMS, and I walk you through editing pages, products and blog posts before handover.",
      },
      {
        q: "Can you work with Shopify or WooCommerce?",
        a: "If you're already on a platform, we'll talk about whether a rebuild or a headless front end makes sense before anything is quoted.",
      },
    ],
  },
  {
    slug: "web-apps",
    title: "Web apps & dashboards",
    summary: "Custom tools with logins, roles and data: booking systems, portals and admin panels.",
    deliverables: ["React + Node/API", "Auth", "Admin panel"],
    timeline: "6–12 weeks",
    fromPrice: "", // {{TODO: starting price}}
    included: [
      "Scoping workshop and a written spec",
      "React front end with a Node.js API",
      "Authentication and role-based access",
      "Admin panel for your team",
      "Staging environment with weekly updates",
      "30 days of post-launch support",
    ],
    notIncluded: ["Native iOS or Android apps", "24/7 on-call support"],
    faq: [
      {
        q: "Who hosts the app?",
        a: "Your accounts, your bill. I set up hosting (usually Vercel or Netlify plus a managed database) in your name and hand over access.",
      },
      {
        q: "Can you take over an existing codebase?",
        a: "Often, yes. I start with a short paid review so we both know what we're dealing with before committing to a bigger quote.",
      },
    ],
  },
  {
    slug: "speed-seo",
    title: "Speed & SEO rescue",
    summary: "Your site already exists but feels slow or doesn't show up in search. I find out why and fix it.",
    deliverables: ["Audit", "Core Web Vitals fixes", "Technical SEO"],
    timeline: "1–2 weeks",
    fromPrice: "", // {{TODO: starting price}}
    included: [
      "Audit of performance, Core Web Vitals and technical SEO",
      "A prioritised list of fixes with before/after measurements",
      "Implementation of the fixes in your codebase",
      "Search Console setup and sitemap submission",
    ],
    notIncluded: ["Ongoing content marketing", "Link building"],
    faq: [
      {
        q: "Do you need access to my code?",
        a: "For the fixes, yes. The audit itself only needs the live URL, so you can start there and decide afterwards.",
      },
    ],
  },
];
