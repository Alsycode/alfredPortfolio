// src/assets/services_data.js
// Edit price/timeline per package as you firm up your rates — numbers here
// are placeholders so clients have something concrete to anchor on.
const Services_Data = [
  {
    s_no: "01",
    s_name: "Landing Page",
    s_desc: "A fast, conversion-focused single page to launch a product, service or campaign.",
    s_price: "Starting at $400",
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
    s_desc: "A complete React / Next.js application — dashboards, portals, booking systems, SaaS MVPs.",
    s_price: "Starting at $1,500",
    s_timeline: "2–6 weeks",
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
    s_price: "Starting at $2,000",
    s_timeline: "3–8 weeks",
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
