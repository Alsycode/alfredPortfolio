import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { filled } from "@/lib/content";

/** Person + ProfessionalService, rendered once in the root layout. */
export function SiteJsonLd() {
  const sameAs = site.socials.map((s) => s.url).filter(filled);
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    image: `${site.url}/images/portrait.webp`,
    address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN" },
    knowsAbout: ["React", "Next.js", "Node.js", "Technical SEO", "Web performance", "E-commerce"],
    sameAs,
  };
  const business = {
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: `${site.name}, ${site.role}`,
    url: site.url,
    image: `${site.url}/images/portrait.webp`,
    email: site.email,
    founder: { "@id": `${site.url}/#person` },
    areaServed: "Worldwide",
    address: person.address,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
  };
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, business] }} />;
}
