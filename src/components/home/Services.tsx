import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { filled } from "@/lib/content";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="02 / Services"
      title="Three ways I can help."
      intro="Fixed scope, fixed price, agreed before anything starts."
    >
      <ul className="grid gap-5 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 0.06} className="flex">
            <article className="flex w-full flex-col rounded-card border border-line bg-elevated p-7 md:p-8">
              <p className="font-mono text-sm text-muted">0{i + 1}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-pretty text-muted">{s.summary}</p>
              <ul className="mb-8 mt-6 space-y-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm">
                    <Check aria-hidden className="size-4 shrink-0 text-accent-ink" />
                    {d}
                  </li>
                ))}
              </ul>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="text-muted">Timeline</dt>
                  <dd className="mt-1 font-medium">{s.timeline}</dd>
                </div>
                <div>
                  <dt className="text-muted">Price</dt>
                  <dd className="mt-1 font-medium">{filled(s.fromPrice) ? `From ${s.fromPrice}` : "Fixed quote"}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </ul>
      <Link href="/services" className="mt-10 inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-accent-ink">
        What&apos;s included in each <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
