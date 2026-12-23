"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-[10px] border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
const label = "text-sm font-medium";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real people never see or fill this field.
    if (data.get("botcheck")) return;
    setStatus("sending");
    setError("");
    data.append("access_key", site.formAccessKey);
    data.append("subject", `New enquiry from ${data.get("name")} via ${new URL(site.url).hostname}`);
    data.append("from_name", "Portfolio contact form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Something went wrong.");
      track("contact_submit", { project_type: String(data.get("project_type") ?? "") });
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-card border border-line bg-elevated p-8">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-on-accent">
          <Check aria-hidden className="size-5" />
        </span>
        <p className="mt-5 text-2xl font-semibold tracking-tight">{contact.success}</p>
        <p className="mt-3 text-muted">
          Meanwhile, here&apos;s{" "}
          <Link href="/#process" className="inline-flex items-center gap-1 font-medium text-fg underline underline-offset-4 hover:text-accent-ink">
            how I work <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="sm:col-span-1">
        <span className={label}>
          Name <span aria-hidden className="text-accent-ink">*</span>
        </span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="sm:col-span-1">
        <span className={label}>
          Email <span aria-hidden className="text-accent-ink">*</span>
        </span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Company or website</span>
        <input name="company" autoComplete="organization" placeholder="Optional" className={field} />
      </label>
      <label>
        <span className={label}>Project type</span>
        <select name="project_type" defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {contact.projectTypes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        <span className={label}>Budget</span>
        <select name="budget" defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {contact.budgets.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Timeline</span>
        <select name="timeline" defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {contact.timelines.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className={label}>
          Message <span aria-hidden className="text-accent-ink">*</span>
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="What are you building, and what would a great result look like?"
          className={`${field} resize-y`}
        />
      </label>
      {/* Honeypot, hidden from people and assistive tech */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-sm text-muted">* Required</p>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400 sm:col-span-2">
          {error} You can also email me at{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
