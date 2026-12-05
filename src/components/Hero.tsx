"use client";

import { useRef, type MouseEvent } from "react";
import { contact, products, profile, stack, stats } from "@/lib/data";
import Button from "./Button";
import HeroNetwork from "./HeroNetwork";
import { ArrowRight, WhatsAppIcon } from "./Icons";
import TerminalWindow from "./TerminalWindow";
import TypingTerminal, { type TerminalLine } from "./TypingTerminal";

const ai = stack.find((g) => g.title.startsWith("AI"));

const statusLines: TerminalLine[] = [
  { type: "cmd", text: "status --live" },
  { type: "out", text: `✓ ${products.length} products in production` },
  { type: "out", text: `✓ AI: ${ai?.items[0] ?? "LLM integrations"}` },
  { type: "out", text: "✓ Availability: open for new projects" },
  { type: "cmd", text: "deploy --prod", gapBefore: true },
  { type: "out", text: "→ build ok · tests ok · shipped", dim: true },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="glow relative overflow-hidden px-6 pb-24 pt-16 sm:pt-24 lg:pb-32"
    >
      <HeroNetwork />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 70%) var(--my, 20%), color-mix(in srgb, var(--accent-2) 14%, transparent), transparent 70%)",
        }}
      />
      <div aria-hidden className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-40" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.headline.lead}{" "}
            <span className="gradient-text whitespace-nowrap">{profile.headline.accent}</span>{" "}
            {profile.headline.tail}
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg text-muted">{profile.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href={contact.whatsapp} external>
              <WhatsAppIcon />
              Start a project
            </Button>
            <Button href="#work" variant="secondary">
              See my work
              <ArrowRight />
            </Button>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-background/80 px-4 py-4 backdrop-blur">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-2xl font-semibold tracking-tight">{s.value}</span>
                  <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/25 blur-2xl"
          />
          <TerminalWindow title="moreblessing@dev: ~">
            <TypingTerminal lines={statusLines} className="min-h-[13.5rem]" />
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
}
