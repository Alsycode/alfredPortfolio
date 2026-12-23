# Lighthouse: this site (local production build)

Lighthouse 12, mobile, simulated throttling, `next start` on a Windows laptop, 2026-12-23.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home | 69 | 100 | 100 | 100 | 3.6 s | 900 ms | 0 |
| /work | 55 | – | – | – | 5.0 s | 1,380 ms | 0 |
| Case study (Mini Greens) | 59 | 100 | 100 | 100 | 3.7 s | 5,420 ms | 0 |
| Case study (Nature Kingdom) | 59 | – | – | – | 3.5 s | 5,930 ms | 0 |
| Contact | 77 | 100 | 100 | 100 | 2.9 s | 760 ms | 0 |
| 404 | 64 | – | – | – | 3.3 s | 1,550 ms | 0 |

"–" means that category was not run for that page.

## Reading these numbers

- Accessibility, best practices and SEO are 100 wherever they were measured, and CLS is 0 everywhere.
- Performance misses the plan's target (PageSpeed mobile >= 95, LCP < 2 s). Even the near-empty 404 page scores 64 here, so a large part is this machine plus the React/Next baseline (about 190 KB of JS). Blocking images or enabling GPU raster did not change the case-study result.
- Case-study pages show one long main-thread task (500 ms+ unthrottled) with no script attributed to it. Profile it on the deployed preview before optimising.

## Next step

Run PageSpeed Insights against the Netlify branch deploy. If performance is still under 95, likely levers in order: drop motion/react from the initial bundle (Reveal is only a 14 px slide), turn off partialPrefetching, and serve the case-study cover smaller on mobile.
