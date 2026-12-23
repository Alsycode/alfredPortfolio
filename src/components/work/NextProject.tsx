import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { Container } from "@/components/ui/Container";

export function NextProject({ study }: { study: CaseStudy }) {
  return (
    <Container className="border-t border-line pt-12">
      <p className="font-mono text-sm uppercase tracking-[0.14em] text-muted">Next case study</p>
      <Link
        href={`/work/${study.slug}`}
        className="group mt-3 inline-flex items-center gap-3 text-3xl font-semibold tracking-tight hover:text-accent-ink md:text-5xl"
      >
        {study.client}
        <ArrowRight aria-hidden className="size-7 transition-transform group-hover:translate-x-1 md:size-9" />
      </Link>
      <p className="mt-2 text-muted">{study.summary}</p>
    </Container>
  );
}
