import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { aboutSnippet } from "@/content/home";
import { site } from "@/content/site";

export function AboutSnippet() {
  return (
    <Section id="about" eyebrow="04 / About">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
        <Image
          src="/images/portrait.webp"
          alt={`Portrait of ${site.name}`}
          width={1086}
          height={1448}
          sizes="(min-width: 768px) 320px, 70vw"
          className="aspect-square w-full max-w-xs rounded-card border border-line object-cover object-[50%_25%]"
        />
        <div>
          <h2 id="about-heading" className="text-3xl font-semibold tracking-tight md:text-5xl">
            {aboutSnippet.title}
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {aboutSnippet.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <p className="text-fg">{aboutSnippet.timezone}</p>
          </div>
          <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-accent-ink">
            More about me <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
