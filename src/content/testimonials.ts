import type { Testimonial } from "./types";
import { caseStudies } from "./case-studies";

// Never fabricated. The homepage section stays hidden until at least one quote
// here is real (i.e. contains no {{TODO}}). Case-study quotes are included
// automatically; add standalone quotes to `extra`.
const extra: Testimonial[] = [];

export const testimonials: Testimonial[] = [
  ...caseStudies.flatMap((c) => (c.testimonial ? [c.testimonial] : [])),
  ...extra,
];
