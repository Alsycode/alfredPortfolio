import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/home";
import { bookingHref, site } from "@/content/site";
import { filled } from "@/lib/content";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
      <Container className="relative grid items-center gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <p className="mb-6 font-mono text-sm leading-relaxed text-muted">{hero.eyebrow}</p>
          <h1 id="hero-heading" className="text-balance text-hero font-semibold leading-[0.98] tracking-[-0.035em]">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted md:text-xl">{hero.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={bookingHref} size="lg" event="book_call_click" eventProps={{ location: "hero" }}>
              {hero.primaryCta}
            </Button>
            <Button href="/work" size="lg" variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted">
            Trusted by <span className="text-fg">{hero.trustedBy.join(" · ")}</span>
            {filled(hero.rating) && <span> · {hero.rating}</span>}
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative overflow-hidden rounded-card border border-line bg-elevated">
            <Image
              src="/images/portrait.webp"
              alt={`${site.name}, freelance web developer`}
              width={1086}
              height={1448}
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 380px, (min-width: 1024px) 340px, (min-width: 640px) 384px, 90vw"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
          <figcaption className="absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-full border border-line bg-bg/90 px-4 py-2.5 text-sm backdrop-blur sm:left-6 sm:right-auto">
            <span className="font-medium">{site.name}</span>
            <span className="text-muted">Kochi · {site.timeZoneLabel}</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
