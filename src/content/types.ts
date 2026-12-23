export type Img = { src: string; width: number; height: number; alt: string };

export type Result = { value: string; label: string; source?: string };

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  companyUrl?: string;
  photo?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  /** 140–160 characters, used as the meta description. */
  seoDescription: string;
  client: string;
  industry: string;
  location: string;
  year: string;
  role: string;
  duration: string;
  stack: string[];
  liveUrl: string;
  cover: Img;
  /** 2-4 real numbers; unfilled ones are hidden */
  results: Result[];
  problem: string[];
  /** Discovery / Design / Build / Launch */
  process: { phase: string; body: string }[];
  gallery: Img[];
  testimonial?: Testimonial;
  featured: boolean;
  order: number;
  /** One-line metric for the homepage card; hidden when unfilled */
  headline?: Result;
};

/** Smaller entries on /work: concept builds, older apps */
export type Project = {
  slug: string;
  title: string;
  summary: string;
  kind: "Client site" | "Concept build" | "App";
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
  cover: Img;
  video?: string;
};
