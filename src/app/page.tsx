import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Stack from "@/components/Stack";
import { contact, products, profile, site, socials } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: site.url,
  jobTitle: "Full-Stack Engineer",
  description: site.description,
  email: `mailto:${contact.email}`,
  telephone: contact.phoneDisplay.replace(/\s/g, ""),
  sameAs: socials.map((s) => s.url),
  worksFor: profile.roles.map((r) => ({ "@type": "Organization", name: r.org, url: r.url })),
  knowsAbout: ["Full-stack development", "AI integrations", "LLMs", "WhatsApp automation"],
  owns: products
    .filter((p) => p.url)
    .map((p) => ({ "@type": "SoftwareApplication", name: p.name, url: p.url })),
};

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Services />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
