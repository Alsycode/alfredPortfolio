import { Hero } from "@/components/home/Hero";
import { LogoStrip } from "@/components/home/LogoStrip";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { Process } from "@/components/home/Process";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { Faq } from "@/components/home/Faq";
import { CtaBand } from "@/components/home/CtaBand";
import { faq } from "@/content/faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <SelectedWork />
      <Services />
      <Testimonials />
      <Process />
      <AboutSnippet />
      <Faq items={faq} />
      <CtaBand />
    </>
  );
}
