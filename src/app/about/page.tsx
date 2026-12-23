import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";
import { LocalTime } from "@/components/layout/LocalTime";
import { about, experience } from "@/content/about";
import { aboutSnippet } from "@/content/home";
import { site } from "@/content/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Alfred Shyam is a freelance React and Next.js developer in Kochi, India, building fast, search-friendly websites and web apps for brands worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Container className="grid gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">About</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {about.intro}
          </h1>
          <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {about.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="text-fg">{aboutSnippet.timezone}</p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={site.resumeUrl} variant="secondary">
              <Download aria-hidden className="size-4" /> Download résumé (PDF)
            </Button>
            <LocalTime />
          </div>
        </div>
        <Image
          src="/images/portrait.webp"
          alt={`Portrait of ${site.name}`}
          width={1086}
          height={1448}
          sizes="(min-width: 1024px) 360px, 90vw"
          className="aspect-[4/5] h-auto w-full max-w-sm rounded-card border border-line object-cover object-top lg:max-w-none"
        />
      </Container>

      <section aria-labelledby="experience-heading" className="border-t border-line py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
            <h2 id="experience-heading" className="text-3xl font-semibold tracking-tight">
              Experience
            </h2>
            <ol className="space-y-12">
              {experience.map((job) => (
                <li key={job.company} className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <p className="font-mono text-sm text-muted sm:pt-1">{filled(job.period) ? job.period : ""}</p>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {job.role} <span className="text-muted">· {job.company}</span>
                    </h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section aria-labelledby="tools-heading" className="border-t border-line py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-16">
            <h2 id="tools-heading" className="text-3xl font-semibold tracking-tight">
              Tools
            </h2>
            <div>
              <p className="text-pretty text-lg leading-relaxed">{about.tools}</p>
              <p className="mt-6 text-muted">{about.education}</p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
