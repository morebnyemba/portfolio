"use client";

import { useState, type FormEvent } from "react";
import { brief, contact } from "@/lib/data";
import { MailIcon, WhatsAppIcon } from "./Icons";

const field =
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/20";

/**
 * Collects a short project brief and hands it off to WhatsApp or email as a
 * pre-filled message — no backend or API keys needed.
 */
export default function ProjectBrief() {
  const [name, setName] = useState("");
  const [needs, setNeeds] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function toggle(need: string) {
    setNeeds((cur) => (cur.includes(need) ? cur.filter((n) => n !== need) : [...cur, need]));
  }

  function compose() {
    return [
      `Hi Moreblessing${name ? `, I'm ${name}` : ""}.`,
      "",
      needs.length ? `Looking for: ${needs.join(", ")}` : null,
      budget ? `Budget: ${budget}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      "",
      message.trim(),
    ]
      .filter((l) => l !== null)
      .join("\n")
      .trim();
  }

  function validate() {
    if (!message.trim() && needs.length === 0) {
      setError("Pick what you need or add a short description.");
      return false;
    }
    setError("");
    return true;
  }

  function sendWhatsApp(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(compose())}`, "_blank", "noopener");
  }

  function sendEmail() {
    if (!validate()) return;
    const subject = `Project enquiry${needs.length ? ` — ${needs[0]}` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`;
  }

  return (
    <form
      onSubmit={sendWhatsApp}
      className="rounded-2xl border border-border bg-background/60 p-5 backdrop-blur sm:p-6"
      aria-label="Project brief"
    >
      <fieldset>
        <legend className="text-sm font-medium">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {brief.needs.map((n) => {
            const on = needs.includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(n)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  on
                    ? "border-accent bg-accent/15 text-foreground"
                    : "border-border text-muted hover:border-muted/50 hover:text-foreground"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <label className="sm:col-span-1">
          <span className="sr-only">Your name</span>
          <input
            className={field}
            placeholder="Your name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Budget</span>
          <select className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Budget</option>
            {brief.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Timeline</span>
          <select className={field} value={timeline} onChange={(e) => setTimeline(e.target.value)}>
            <option value="">Timeline</option>
            {brief.timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-3 block">
        <span className="sr-only">Project description</span>
        <textarea
          className={`${field} min-h-28 resize-y`}
          placeholder="A few lines about what you're building…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      {error && (
        <p role="alert" className="mt-3 text-sm text-accent">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-white"
        >
          <WhatsAppIcon />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={sendEmail}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-surface-hover"
        >
          <MailIcon />
          Send via email
        </button>
      </div>
    </form>
  );
}
