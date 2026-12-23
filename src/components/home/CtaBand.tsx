import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ctaBand } from "@/content/home";
import { bookingHref, site } from "@/content/site";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="py-16 md:py-24">
      <Container>
        <div className="bg-grid relative overflow-hidden rounded-card border border-line bg-elevated px-6 py-14 sm:px-12 md:py-20">
          <h2 id="cta-heading" className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-5xl md:leading-[1.05]">
            {ctaBand.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{ctaBand.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={bookingHref} size="lg" event="book_call_click" eventProps={{ location: "cta_band" }}>
              Book a call
            </Button>
            <Button href={`mailto:${site.email}`} size="lg" variant="secondary" event="email_click" eventProps={{ location: "cta_band" }}>
              Email me
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
