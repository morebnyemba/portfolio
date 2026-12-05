import Link from "next/link";
import { clientSites, products } from "@/lib/data";
import { ArrowUpRight } from "./Icons";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import Section from "./Section";

function hostname(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Products I've built and the platforms I run."
      className="bg-surface"
      description="My own products, shipped and operating in production — plus client platforms built and maintained through Slyker Tech."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((project, i) => (
          <Reveal key={project.name} delay={i * 80} className="h-full">
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight">Client &amp; professional websites</h3>
          <span className="font-mono text-xs text-muted">{clientSites.length} live</span>
        </div>
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
          {clientSites.map((site) => (
            <li key={site.url}>
              <Link
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-hover sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:px-6"
              >
                <span className="font-medium">{site.name}</span>
                <span className="hidden text-sm text-muted sm:block">{site.sector}</span>
                <span className="hidden font-mono text-xs text-muted sm:block">
                  {hostname(site.url)}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
