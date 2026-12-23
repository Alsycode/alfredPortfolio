import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { testimonials } from "@/content/testimonials";
import { filled } from "@/lib/content";

/** Hidden entirely until at least one real quote exists. */
export function Testimonials() {
  const real = testimonials.filter((t) => filled(t.quote) && filled(t.name) && filled(t.role));
  if (real.length === 0) return null;
  return (
    <Section id="testimonials" eyebrow="Clients" title="In their words.">
      <ul className="grid gap-5 lg:grid-cols-3">
        {real.slice(0, 3).map((t) => (
          <li key={t.name}>
            <figure className="flex h-full flex-col rounded-card border border-line bg-elevated p-7">
              <blockquote className="text-pretty text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-7">
                {t.photo && (
                  <Image src={t.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
                )}
                <span className="text-sm">
                  <span className="block font-medium">{t.name}</span>
                  <span className="text-muted">
                    {t.role},{" "}
                    {t.companyUrl ? (
                      <a href={t.companyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent-ink">
                        {t.company}
                      </a>
                    ) : (
                      t.company
                    )}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
