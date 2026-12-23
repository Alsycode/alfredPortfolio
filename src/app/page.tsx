import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/content/site";

// Phase 2 placeholder; the homepage sections land in Phase 3.
export default function HomePage() {
  return (
    <section className="bg-grid py-24 md:py-32">
      <Container>
        <h1 className="max-w-4xl text-balance text-hero font-semibold leading-[0.98] tracking-tight">
          Fast, SEO-ready websites that turn visitors into customers.
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={bookingHref} size="lg" event="book_call_click">
            Book a free 20-min call
          </Button>
          <Button href="/work" size="lg" variant="secondary">
            See case studies
          </Button>
        </div>
      </Container>
    </section>
  );
}
