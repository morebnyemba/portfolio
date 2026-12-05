import Link from "next/link";
import { industries, profile } from "@/lib/data";
import { ArrowUpRight, CheckIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Production systems, <span className="text-muted">not prototypes.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-foreground/85">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-2 pt-3">
            {industries.map((i) => (
              <span
                key={i}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
              >
                {i}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="space-y-4">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-sky-50 to-white p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Currently</h3>
            <ul className="mt-4 space-y-3">
              {profile.roles.map((r) => (
                <li key={r.org}>
                  <Link
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4"
                  >
                    <span>
                      <span className="block font-medium">{r.title}</span>
                      <span className="text-sm text-muted">{r.org}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-gradient-to-br from-green-50 to-white p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Open for
            </h3>
            <ul className="mt-4 space-y-3">
              {profile.focus.map((f) => (
                <li key={f} className="flex gap-3 text-sm">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted">{profile.location}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
