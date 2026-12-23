import Link from "next/link";
import { cacheLife } from "next/cache";
import { site } from "@/content/site";
import { filled } from "@/lib/content";
import { LocalTime } from "./LocalTime";
import { EmailLink } from "./EmailLink";

async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const socials = site.socials.filter((s) => filled(s.url));
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-content gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="text-lg font-semibold tracking-tight">{site.name}</p>
          <p className="mt-2 max-w-xs text-muted">{site.role}, working with clients worldwide.</p>
          <EmailLink className="mt-6 inline-block text-lg font-medium underline decoration-line underline-offset-4 hover:decoration-accent" location="footer" />
          <LocalTime className="mt-3" />
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.14em] text-muted">Site</p>
          <ul className="space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center hover:text-accent-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.14em] text-muted">Elsewhere</p>
          <ul className="space-y-1">
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center hover:text-accent-ink">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.resumeUrl} className="inline-flex min-h-10 items-center text-sm text-muted hover:text-accent-ink">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-content px-5 pb-10 text-sm text-muted sm:px-8">
        © <CopyrightYear /> {site.name}
      </div>
    </footer>
  );
}
