import { contact, services, workflow } from "@/lib/data";
import Button from "./Button";
import { CheckIcon, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Ways to work together."
      className="bg-surface"
      description="Scoped project builds, or hourly technical support when something needs fixing — debugging, a deployment, a server on fire."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.name} delay={i * 80} className="h-full">
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                service.featured
                  ? "border-sky bg-gradient-to-b from-sky/25 via-mint/10 to-white shadow-lg shadow-sky-900/5"
                  : "border-border bg-white"
              }`}
            >
              {service.featured && (
                <span className="absolute -top-3 left-6 rounded-full btn-primary px-3 py-0.5 text-[11px] font-semibold">
                  Most requested
                </span>
              )}
              <h3 className="font-medium">{service.name}</h3>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight">{service.price}</span>
                {service.unit && <span className="text-sm text-muted">{service.unit}</span>}
              </p>
              <p className="mt-3 text-sm text-muted">{service.description}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                href={contact.whatsapp}
                external
                variant={service.featured ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                <WhatsAppIcon />
                {service.featured ? "Discuss a project" : "Book support"}
              </Button>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="text-xl font-semibold tracking-tight">How a project runs</h3>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((s) => (
            <li key={s.step} className="bg-white p-6">
              <span className="font-mono text-xs text-accent">{s.step}</span>
              <p className="mt-3 font-medium">{s.title}</p>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
