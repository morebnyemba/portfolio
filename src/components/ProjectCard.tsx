import Link from "next/link";
import type { Product } from "@/lib/data";
import { ArrowUpRight } from "./Icons";
import ProjectPreview from "./ProjectPreview";
import Spotlight from "./Spotlight";

export default function ProjectCard({ project, index }: { project: Product; index: number }) {
  const card = (
    <Spotlight className="h-full rounded-2xl">
      <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-xl group-hover:shadow-black/40">
        <div className="flex h-5 items-center justify-between gap-4">
          <span className="font-mono text-xs text-muted">
            {String(index + 1).padStart(2, "0")} · {project.category}
          </span>
          {project.url ? (
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
          ) : (
            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
              Private
            </span>
          )}
        </div>
        <div className="mt-5">
          <ProjectPreview project={project} />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background/50 px-2.5 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        {project.url && (
          <span className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted transition-colors group-hover:text-foreground">
            {new URL(project.url).hostname}
          </span>
        )}
      </article>
    </Spotlight>
  );

  if (!project.url) return card;

  return (
    <Link
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — visit site`}
      className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {card}
    </Link>
  );
}
