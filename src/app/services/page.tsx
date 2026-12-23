import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/home/Faq";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/home/CtaBand";
import { services } from "@/content/services";
import { faq } from "@/content/faq";
import { bookingHref } from "@/content/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Marketing and e-commerce websites, web apps and dashboards, and speed & SEO rescues. Fixed scope and a fixed quote, built with React and Next.js.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Container className="pb-8 pt-10 md:pb-12 md:pt-16">
        <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">Services</p>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
          Fixed scope. Fixed price. Agreed up front.
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-xl text-muted">
          Three ways to work together. Not sure which fits? Book a call and we&apos;ll work it out in 20 minutes.
        </p>
        <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm hover:border-fg/40">
              {s.title}
            </a>
          ))}
        </nav>
      </Container>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-heading`} className="scroll-mt-20 border-t border-line py-16 md:py-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
              <div>
                <p className="font-mono text-sm text-muted">0{i + 1}</p>
                <h2 id={`${s.slug}-heading`} className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                  {s.title}
                </h2>
                <p className="mt-4 text-pretty text-lg text-muted">{s.summary}</p>
                <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-5">
                  <div>
                    <dt className="text-sm text-muted">Typical timeline</dt>
                    <dd className="mt-1 text-xl font-semibold">{s.timeline}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Price</dt>
                    <dd className="mt-1 text-xl font-semibold">{filled(s.fromPrice) ? `From ${s.fromPrice}` : "Fixed quote"}</dd>
                  </div>
                </dl>
                <Button href={bookingHref} className="mt-8" event="book_call_click" eventProps={{ location: `services_${s.slug}` }}>
                  Book a call about this
                </Button>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-[0.12em] text-muted">Included</h3>
                  <ul className="mt-4 space-y-3">
                    {s.included.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-ink" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-[0.12em] text-muted">Not included</h3>
                  <ul className="mt-4 space-y-3 text-muted">
                    {s.notIncluded.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Minus aria-hidden className="mt-0.5 size-5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {s.faq.length > 0 && (
                  <div className="sm:col-span-2">
                    <h3 className="font-mono text-sm uppercase tracking-[0.12em] text-muted">Questions</h3>
                    <div className="mt-2 divide-y divide-line border-y border-line">
                      {s.faq.map((f) => (
                        <details key={f.q} className="group">
                          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-medium">
                            {f.q}
                            <span aria-hidden className="text-xl text-muted transition-transform group-open:rotate-45">
                              +
                            </span>
                          </summary>
                          <p className="pb-5 text-muted">{f.a}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      ))}

      <Process />
      <Faq items={faq} eyebrow="FAQ" title="Pricing, payment and ownership" id="services-faq" />
      <CtaBand />
    </>
  );
}
