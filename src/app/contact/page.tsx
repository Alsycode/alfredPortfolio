import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { EmailLink } from "@/components/layout/EmailLink";
import { LocalTime } from "@/components/layout/LocalTime";
import { AvailabilityBadge } from "@/components/layout/AvailabilityBadge";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 20-minute intro call or send a project enquiry to Alfred Shyam, freelance React and Next.js developer. Replies within one business day.",
  alternates: { canonical: "/contact" },
};

/** Cal.com and Calendly both render their booking page inside an iframe. */
function embedUrl(url: string) {
  const u = new URL(url);
  if (u.hostname.endsWith("cal.com")) u.searchParams.set("embed", "true");
  if (u.hostname.endsWith("calendly.com")) u.searchParams.set("hide_gdpr_banner", "1");
  return u.toString();
}

export default function ContactPage() {
  const socials = site.socials.filter((s) => filled(s.url));
  return (
    <>
      <Container className="pb-10 pt-10 md:pb-14 md:pt-16">
        <p className="font-mono text-sm uppercase tracking-[0.14em] text-accent-ink">Contact</p>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
          {contact.title}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-xl text-muted">{contact.intro}</p>
        <AvailabilityBadge className="mt-6" />
      </Container>

      <Container className="grid gap-14 pb-20 md:pb-28 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="mb-6 text-2xl font-semibold tracking-tight">
            Tell me about the project
          </h2>
          <ContactForm />
        </section>

        <aside className="space-y-10">
          <section id="book" aria-labelledby="book-heading" className="scroll-mt-24">
            <h2 id="book-heading" className="text-2xl font-semibold tracking-tight">
              Book a 20-min intro call
            </h2>
            {filled(site.bookingUrl) ? (
              <>
                <iframe
                  src={embedUrl(site.bookingUrl)}
                  title="Book a 20-minute intro call"
                  loading="lazy"
                  className="mt-5 h-[640px] w-full rounded-card border border-line bg-elevated"
                />
                <p className="mt-3 text-sm text-muted">Times show in your own time zone.</p>
              </>
            ) : (
              <p className="mt-3 text-muted">
                {contact.bookingFallback}{" "}
                <EmailLink location="contact_booking" className="font-medium text-fg underline underline-offset-4 hover:text-accent-ink" />
              </p>
            )}
          </section>

          <section aria-labelledby="direct-heading">
            <h2 id="direct-heading" className="text-2xl font-semibold tracking-tight">
              Or reach me directly
            </h2>
            <ul className="mt-4 space-y-2 text-lg">
              <li>
                <EmailLink location="contact_page" className="underline decoration-line underline-offset-4 hover:decoration-accent" />
              </li>
              {filled(site.whatsappUrl) && (
                <li>
                  <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-accent">
                    WhatsApp
                  </a>
                </li>
              )}
              {socials.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-accent">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <LocalTime className="mt-5" />
          </section>
        </aside>
      </Container>
    </>
  );
}
