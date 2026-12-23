import { Plus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";

export function Faq({
  items,
  eyebrow = "05 / FAQ",
  title = "Questions clients usually ask.",
  id = "faq",
}: {
  items: { q: string; a: string }[];
  eyebrow?: string;
  title?: string;
  id?: string;
}) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title}>
      <div className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium">
              {item.q}
              <Plus aria-hidden className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl pb-6 text-pretty leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </Section>
  );
}
