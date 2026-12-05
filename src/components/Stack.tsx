import { stack } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";
import Spotlight from "./Spotlight";

export default function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Tools I reach for."
      description="A pragmatic, production-tested toolkit — chosen for reliability, not hype."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {stack.map((group, i) => (
          <Reveal key={group.title} delay={i * 80} className="h-full">
            <Spotlight className="h-full rounded-2xl" color="var(--accent-2)">
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 group-hover:border-accent-2/40">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
                  <span className="font-mono text-xs text-muted">
                    ./{group.title.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{group.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-background/60 px-3 py-1.5 font-mono text-xs text-foreground/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
