import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-20 border-t border-border px-6 py-24 sm:py-28 ${className ?? ""}`}
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-sky-400 to-green-500" />
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          {description && <p className="mt-4 text-pretty text-lg text-muted">{description}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
