import { Section } from "@/components/ui/Section";
import { processSteps } from "@/content/process";

export function Process() {
  return (
    <Section
      id="process"
      eyebrow="03 / Process"
      title="How a project runs."
      intro="Clear steps, a fixed quote, and a staging link you can check any time."
    >
      <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-5">
        {processSteps.map((step, i) => (
          <li key={step.title} className="flex flex-col bg-bg p-6 md:min-h-64">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-sm text-accent-ink">0{i + 1}</span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{step.duration}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight md:mt-auto">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
