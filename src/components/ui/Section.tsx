import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  id?: string;
  /** Small mono label above the heading, e.g. "02 / Services" */
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Heading level for the section title (default h2) */
  as?: "h1" | "h2";
};

export function Section({ id, eyebrow, title, intro, children, className = "", as = "h2" }: Props) {
  const Heading = as;
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`scroll-mt-20 py-16 md:py-28 ${className}`}>
      <Container>
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-3xl md:mb-14">
            {eyebrow && (
              <p className="mb-4 font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">{eyebrow}</p>
            )}
            {title && (
              <Heading id={headingId} className="text-balance text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">
                {title}
              </Heading>
            )}
            {intro && <div className="mt-5 text-pretty text-lg leading-relaxed text-muted">{intro}</div>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}
