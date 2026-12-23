import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { filled } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";
import { BrowserFrame } from "./BrowserFrame";

export function CaseStudyCard({ study, headingLevel = "h3" }: { study: CaseStudy; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const metric = study.headline && filled(study.headline.value) && filled(study.headline.label) ? study.headline : undefined;
  return (
    <article className="group relative flex flex-col">
      <BrowserFrame
        image={study.cover}
        url={study.liveUrl}
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Tag>{study.industry}</Tag>
          <span className="text-sm text-muted">{study.location}</span>
        </div>
        <Heading className="mt-3 text-2xl font-semibold tracking-tight">
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0">
            {study.client}
          </Link>
        </Heading>
        <p className="mt-2 text-pretty text-muted">{study.summary}</p>
        {metric && (
          <p className="mt-4">
            <span className="text-3xl font-semibold tracking-tight text-accent-ink">{metric.value}</span>{" "}
            <span className="text-sm text-muted">{metric.label}</span>
          </p>
        )}
        <p className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium">
          Read case study
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
