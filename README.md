# Alfred Shyam · Freelance React & Next.js Developer

Portfolio and lead-generation site. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Motion, deployed on Netlify.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; every page prerenders
npm run lint
npm run todos    # list every {{TODO}} placeholder still in the content
```

Node 22 (set in `netlify.toml`).

## Where things live

| What | Where |
|---|---|
| Name, email, booking link, socials, availability | `src/content/site.ts` |
| Homepage copy | `src/content/home.ts`, `process.ts`, `faq.ts`, `clients.ts`, `testimonials.ts` |
| Services and prices | `src/content/services.ts` |
| Case studies (`/work/<slug>`) | `src/content/case-studies.ts`, images in `public/images/work/<slug>/` |
| Other projects on `/work` | `src/content/projects.ts` |
| About page and experience | `src/content/about.ts` |
| Contact form options | `src/content/contact.ts` |
| Old-URL redirects | `next.config.ts` |
| Audits | `docs/audits/` |

## Placeholders

Anything not confirmed yet is written as `{{TODO: …}}`. Components hide unfilled values (see `filled()` in `src/lib/content.ts`), so placeholders never show on the live site; a section with nothing real in it, such as testimonials or client logos, doesn't render at all. Run `npm run todos` to see what's left.

Never fill a placeholder with an invented quote, client, metric or price.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, e.g. `https://alfredshyam.com`. Defaults to `https://alfreactdev.netlify.app`. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Turns on Plausible analytics. Unset means no analytics script at all. |

## Analytics events

`book_call_click`, `contact_submit`, `email_click`, `case_study_view`, sent through `track()` in `src/lib/analytics.ts`.
