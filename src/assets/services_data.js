// src/assets/services_data.js
// Pricing benchmarked for the Indian market (solo freelancer, 3 yrs exp):
// positioned above bottom-tier gig marketplaces (Fiverr/Upwork race-to-the-
// bottom, ~₹3k-5k) but well under agency/team quotes (₹5L-30L+ for web apps).
// Edit per package as you firm up your rates. Numbers here are a starting
// point so clients have something concrete to anchor on.
//
// Rate research (Dec 2026, vendor/blog sources, treat as rough):
//  - Kochi small-business site: ~₹15k-80k; India freelancer site: ₹10k-80k
//  - India mid-level (2-5 yrs) hourly: ~₹800-2,000; intl client rate ~$20-52/hr
//  - Freelancer React Native MVP in India: ~₹1.5L-5L
// Working rates (all cut 50% from the first pass): local hourly ₹500;
// overseas hourly $15; quote fixed price.
// Overseas fixed prices (USD) ~ landing $225, web app $600, mobile $1,250.
const Services_Data = [
  {
    s_no: "01",
    s_name: "Landing Page",
    s_desc: "A fast, conversion-focused single page to launch a product, service or campaign.",
    s_price: "Starting at ₹10,000",
    s_timeline: "~1 week",
    s_features: [
      "Custom design, no templates",
      "Mobile-first & responsive",
      "Contact form + analytics",
      "1 round of revisions",
    ],
    s_featured: false,
  },
  {
    s_no: "02",
    s_name: "Full Web App",
    s_desc: "A complete React / Next.js application: dashboards, portals, booking systems, SaaS MVPs.",
    s_price: "Starting at ₹45,000",
    s_timeline: "3–6 weeks",
    s_features: [
      "Auth, database & API integration",
      "Admin/dashboard views",
      "Deployment & basic SEO",
      "2 rounds of revisions",
    ],
    s_featured: true,
  },
  {
    s_no: "03",
    s_name: "Mobile App",
    s_desc: "A cross-platform React Native app for iOS and Android from a single codebase.",
    s_price: "Starting at ₹87,500",
    s_timeline: "4–8 weeks",
    s_features: [
      "iOS + Android from one codebase",
      "Push notifications & offline support",
      "App store submission help",
      "2 rounds of revisions",
    ],
    s_featured: false,
  },
];

export default Services_Data;
