import Link from "next/link";
import type { ReactNode } from "react";
import { contact } from "@/lib/data";
import { GlobeIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import ProjectBrief from "./ProjectBrief";
import Reveal from "./Reveal";

const channels: { label: string; value: string; href: string; icon: ReactNode; external?: boolean }[] = [
  { label: "WhatsApp", value: "Fastest reply", href: contact.whatsapp, icon: <WhatsAppIcon />, external: true },
  { label: "Call", value: contact.phoneDisplay, href: contact.call, icon: <PhoneIcon /> },
  {
    label: "Agency",
    value: new URL(contact.agency).hostname,
    href: contact.agency,
    icon: <GlobeIcon />,
    external: true,
  },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: <MailIcon /> },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 px-6 py-24 sm:py-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-sky/60 bg-gradient-to-br from-sky-50 via-white to-green-50 px-6 py-14 sm:px-14 sm:py-20">
        <div aria-hidden className="glow pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/40 blur-3xl"
        />
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
            <h2
              id="contact-title"
              className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              Have a project in mind?
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted">
              Tell me what you&apos;re building. I&apos;ll tell you honestly if it&apos;s a good
              idea — and how I&apos;d build it.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {channels.map((c) => (
                <li key={c.label} className={c.label === "Email" || c.label === "Agency" ? "sm:col-span-2" : undefined}>
                  <Link
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 transition-colors hover:border-sky hover:shadow-sm"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border text-muted transition-colors group-hover:text-accent">
                      {c.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">{c.label}</span>
                      <span className="block truncate text-sm font-medium">{c.value}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
              Quick brief · ~1 minute
            </p>
            <ProjectBrief />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
