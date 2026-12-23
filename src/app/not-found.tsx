import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { featuredCaseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 md:py-36">
      <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">404</p>
      <h1 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        The link may be old, or the page may have moved. These might be what you were after:
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg">
        {featuredCaseStudies.map((c) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="underline decoration-line underline-offset-4 hover:decoration-accent">
              {c.client} case study
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Go to the homepage</Button>
        <Button href="/contact" variant="secondary">
          Get in touch
        </Button>
      </div>
    </Container>
  );
}
