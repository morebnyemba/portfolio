import Image from "next/image";
import type { Product } from "@/lib/data";

/** Browser-window mockup: shows a screenshot when one exists, otherwise a styled stand-in. */
export default function ProjectPreview({ project }: { project: Product }) {
  const host = project.url ? new URL(project.url).hostname : "private build";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-slate-300/70" />
        <span className="h-2 w-2 rounded-full bg-slate-300/70" />
        <span className="h-2 w-2 rounded-full bg-slate-300/70" />
        <span className="ml-2 truncate rounded bg-white px-2 py-0.5 font-mono text-[10px] text-muted">
          {host}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]"
            style={{
              background: `radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, ${project.color} 40%, transparent), transparent 60%), radial-gradient(80% 80% at 100% 100%, color-mix(in srgb, var(--sky) 45%, transparent), transparent 60%), var(--surface)`,
            }}
          >
            {/* faux UI */}
            <div className="absolute inset-x-5 top-5 flex items-center justify-between">
              <span className="h-2 w-14 rounded-full bg-slate-900/25" />
              <span className="flex gap-1.5">
                <span className="h-2 w-6 rounded-full bg-slate-300/70" />
                <span className="h-2 w-6 rounded-full bg-slate-300/70" />
                <span className="h-2 w-8 rounded-full" style={{ background: project.color }} />
              </span>
            </div>
            <div className="absolute inset-x-5 bottom-5">
              <span
                className="grid h-12 w-12 place-items-center rounded-xl text-xl font-bold text-white shadow-lg"
                style={{ background: project.color }}
              >
                {project.name[0]}
              </span>
              <div className="mt-3 space-y-1.5">
                <span className="block h-1.5 w-3/4 rounded-full bg-slate-900/15" />
                <span className="block h-1.5 w-1/2 rounded-full bg-slate-900/10" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
