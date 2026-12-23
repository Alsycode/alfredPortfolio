// All personal and global data lives here; components never hard-code it.
// Empty strings are placeholders Alfred fills in; they are hidden until then.

export type Social = { id: "linkedin" | "github" | "upwork" | "contra"; label: string; url: string };

export const site = {
  name: "Alfred Shyam",
  firstName: "Alfred",
  role: "Freelance React & Next.js Developer",
  // {{TODO: switch to the custom domain (and NEXT_PUBLIC_SITE_URL) once it is live}}
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alfreactdev.netlify.app",
  // {{TODO: hello@<domain> once the professional mailbox exists}}
  email: "shyamalfred@gmail.com",
  location: "Kochi, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  // Shown as "Available for new projects from <month>"; empty = no month shown.
  availableFrom: "", // {{TODO: e.g. "February"}}
  // Cal.com / Calendly event URL for a 20-min intro call. Empty = "Book a call"
  // falls back to the contact page.
  bookingUrl: "", // {{TODO: e.g. https://cal.com/alfredshyam/intro}}
  // WhatsApp Business click-to-chat link (https://wa.me/<number>). Empty = hidden.
  whatsappUrl: "", // {{TODO: WhatsApp Business link}}
  resumeUrl: "/resume-alf.pdf",
  // Web3Forms public access key (already used by the previous site's form).
  formAccessKey: "48f93888-7ed5-42a0-9deb-4cbd117f98d7",
  socials: [
    { id: "linkedin", label: "LinkedIn", url: "" }, // {{TODO: LinkedIn URL}}
    { id: "github", label: "GitHub", url: "https://github.com/Alsycode" },
    { id: "upwork", label: "Upwork", url: "" }, // {{TODO: Upwork URL}}
    { id: "contra", label: "Contra", url: "" }, // {{TODO: Contra URL}}
  ] satisfies Social[],
  nav: [
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const bookingHref = site.bookingUrl || "/contact#book";
