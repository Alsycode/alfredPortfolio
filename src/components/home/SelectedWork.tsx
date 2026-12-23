import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { featuredCaseStudies } from "@/content/case-studies";

export function SelectedWork() {
  return (
    <Section
      id="work"
      eyebrow="01 / Selected work"
      title="Sites that sell, book and get found."
      intro="A few recent client projects, from a subscription shop to a farmland marketplace."
    >
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {featuredCaseStudies.slice(0, 3).map((study, i) => (
          <Reveal as="li" key={study.slug} delay={i * 0.06}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </ul>
      <div className="mt-14">
        <Button href="/work" variant="secondary">
          All work
        </Button>
      </div>
    </Section>
  );
}
