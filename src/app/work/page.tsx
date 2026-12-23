import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyCard } from "@/components/work/CaseStudyCard";
import { ProjectCard } from "@/components/work/ProjectCard";
import { CtaBand } from "@/components/home/CtaBand";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and selected projects by Alfred Shyam: e-commerce, marketplace and hospitality sites, plus WebGL concept builds and full-stack web apps.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const concepts = projects.filter((p) => p.kind === "Concept build");
  const apps = projects.filter((p) => p.kind === "App");
  return (
    <>
      <Section
        as="h1"
        id="case-studies"
        eyebrow="Work"
        title="Case studies"
        intro="Client projects, written up: what they needed, what I built, and what changed."
        className="pt-10 md:pt-16"
      >
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {[...caseStudies]
            .sort((a, b) => a.order - b.order)
            .map((study, i) => (
              <Reveal as="li" key={study.slug} delay={i * 0.05}>
                <CaseStudyCard study={study} headingLevel="h2" />
              </Reveal>
            ))}
        </ul>
      </Section>

      <Section
        id="concepts"
        eyebrow="Experiments"
        title="Concept builds"
        intro="Self-initiated sites where I push on animation, WebGL and scroll storytelling. Not client work, but the same techniques go into client projects."
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apps" eyebrow="Full-stack" title="Web apps" intro="React and Node.js applications with logins, roles and dashboards.">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
