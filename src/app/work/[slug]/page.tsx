import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { ResultStats } from "@/components/work/ResultStats";
import { NextProject } from "@/components/work/NextProject";
import { TrackView } from "@/components/work/TrackView";
import { CtaBand } from "@/components/home/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { filled } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const description = study.seoDescription;
  return {
    title: `${study.client} case study`,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: `${study.client}: ${study.summary}`, description, url: `/work/${study.slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const sorted = [...caseStudies].sort((a, b) => a.order - b.order);
  const next = sorted[(sorted.findIndex((c) => c.slug === study.slug) + 1) % sorted.length];

  const meta = [
    ["Client", study.client],
    ["Industry", study.industry],
    ["Location", study.location],
    ["Year", study.year],
    ["Role", study.role],
    ["Duration", study.duration],
  ].filter(([, v]) => filled(v));

  const problem = study.problem.filter(filled);
  const process = study.process.filter((p) => filled(p.body));
  const quote = study.testimonial && filled(study.testimonial.quote) && filled(study.testimonial.name) ? study.testimonial : undefined;

  return (
    <article>
      <TrackView slug={study.slug} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${study.client} case study`,
          headline: study.title,
          description: study.summary,
          url: `${site.url}/work/${study.slug}`,
          image: `${site.url}${study.cover.src}`,
          creator: { "@id": `${site.url}/#person` },
          author: { "@type": "Person", name: site.name, url: site.url },
          about: { "@type": "WebSite", name: study.title, url: study.liveUrl },
          ...(filled(study.year) ? { dateCreated: study.year } : {}),
          keywords: [study.industry, ...study.stack].join(", "),
        }}
      />
      <Container className="pb-12 pt-10 md:pb-16 md:pt-16">
        <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">Case study</p>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
          {study.title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-xl text-muted">{study.summary}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-3 lg:grid-cols-6">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button href={study.liveUrl} variant="secondary">
            Visit live site <ArrowUpRight aria-hidden className="size-4" />
          </Button>
          <p className="font-mono text-sm text-muted">{study.stack.join(" · ")}</p>
        </div>
      </Container>

      <Container className="pb-12 md:pb-16">
        <BrowserFrame image={study.cover} url={study.liveUrl} sizes="(min-width: 1200px) 1136px, 100vw" priority />
      </Container>

      <Container className="pb-16 md:pb-24">
        <ResultStats results={study.results} />
      </Container>

      <Container size="prose" className="space-y-16 pb-16 md:space-y-20 md:pb-24">
        {problem.length > 0 && (
          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="text-3xl font-semibold tracking-tight">
              The problem
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
              {problem.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {process.length > 0 && (
          <section aria-labelledby="process-heading">
            <h2 id="process-heading" className="text-3xl font-semibold tracking-tight">
              What I did
            </h2>
            <ol className="mt-6 space-y-8">
              {process.map((step) => (
                <li key={step.phase} className="grid gap-2 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <h3 className="font-mono text-sm uppercase tracking-[0.12em] text-accent-ink sm:pt-1.5">{step.phase}</h3>
                  <p className="text-lg leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </Container>

      {study.gallery.length > 0 && (
        <Container className="pb-16 md:pb-24">
          <h2 className="sr-only">Screens</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {study.gallery.map((img) => {
              const tall = img.height > img.width;
              return (
                <li key={img.src} className={tall ? "mx-auto w-full max-w-xs md:max-w-none" : "md:col-span-2 lg:col-span-1"}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes={tall ? "(min-width: 768px) 40vw, 80vw" : "(min-width: 1024px) 568px, 100vw"}
                    className="h-auto w-full rounded-card border border-line"
                  />
                </li>
              );
            })}
          </ul>
        </Container>
      )}

      {quote && (
        <Container size="prose" className="pb-16 md:pb-24">
          <figure className="border-l-2 border-accent pl-6 md:pl-8">
            <blockquote className="text-pretty text-2xl leading-snug tracking-tight md:text-3xl">“{quote.quote}”</blockquote>
            <figcaption className="mt-6 text-muted">
              <span className="font-medium text-fg">{quote.name}</span>, {quote.role}, {quote.company}
            </figcaption>
          </figure>
        </Container>
      )}

      {next && next.slug !== study.slug && <NextProject study={next} />}
      <CtaBand />
    </article>
  );
}
