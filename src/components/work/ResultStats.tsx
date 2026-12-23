import type { Result } from "@/content/types";
import { filled } from "@/lib/content";

export function ResultStats({ results }: { results: Result[] }) {
  const real = results.filter((r) => filled(r.value) && filled(r.label));
  if (real.length === 0) return null;
  return (
    <section aria-label="Results">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-4">
        {real.map((r) => (
          <div key={r.label} className="flex flex-col-reverse justify-end bg-bg p-6 md:p-8">
            <dt className="mt-2 text-sm text-muted">
              {r.label}
              {r.source && <span className="mt-1 block text-xs">{r.source}</span>}
            </dt>
            <dd className="text-4xl font-semibold tracking-tight text-accent-ink md:text-5xl">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
