/**
 * All site content lives here. Components only read from this file, so
 * updating the portfolio is a data change, not a code change.
 */

// ---------------------------------------------------------------------------
// Site & profile
// ---------------------------------------------------------------------------

function resolveSiteUrl() {
  // 1. Explicit override (set this in Vercel → Settings → Environment Variables)
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  // 2. Vercel's production domain, available automatically on Vercel builds
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  // 3. Fallback
  return "https://morebnyemba.slykertech.net";
}

export const site = {
  url: resolveSiteUrl().replace(/\/$/, ""),
  name: "Moreblessing Nyemba",
  title: "Moreblessing Nyemba — Full-Stack Engineer & AI Integrations",
  description:
    "Full-stack engineer building production systems across FinTech, WhatsApp automation, and AI/LLM integrations. Open for project work and technical support.",
  locale: "en_US",
  keywords: [
    "Full-stack engineer",
    "AI integrations",
    "LLM",
    "WhatsApp automation",
    "Django",
    "Next.js",
    "React Native",
    "Zimbabwe",
  ],
};

export const profile = {
  name: "Moreblessing Nyemba",
  firstName: "Moreblessing",
  role: "Full-Stack Engineer · AI Integrations",
  location: "Zimbabwe · Working remotely worldwide",
  availability: "Open for new projects — not looking for a role",
  headline: { lead: "Full-stack engineering,", accent: "AI-native", tail: "by default." },
  intro:
    "I design and ship production systems end to end — backends, frontends, and the LLM integrations that turn a product into something genuinely intelligent.",
  about: [
    "I build production systems end to end — backend architecture, API design, database performance, and the frontends that sit on top of them.",
    "My work spans multi-tenant SaaS, WhatsApp-based automation at scale, and client platforms across FinTech, travel, and logistics, with deep, hands-on expertise wiring AI and LLM tooling into real products — not just prototypes.",
  ],
  roles: [
    { title: "Founder", org: "Slyker Tech Web Services", url: "https://slykertech.net" },
  ],
  focus: [
    "Production-grade AI & LLM integrations",
    "Conversational & WhatsApp automation platforms",
    "Full-stack builds — API to UI — done right",
  ],
};

// ---------------------------------------------------------------------------
// Contact & socials
// ---------------------------------------------------------------------------

export const contact = {
  whatsapp: "https://wa.me/263787211325",
  call: "tel:+263787211325",
  phoneDisplay: "+263 78 721 1325",
  email: "morebnyemba@gmail.com",
  agency: "https://slykertech.net",
};

export type Social = { label: string; url: string };

export const socials: Social[] = [
  { label: "GitHub", url: "https://github.com/morebnyemba" },
  { label: "Slyker Tech", url: "https://slykertech.net" },
];

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

// ---------------------------------------------------------------------------
// Stack
// ---------------------------------------------------------------------------

export type StackGroup = { title: string; summary: string; items: string[] };

export const stack: StackGroup[] = [
  {
    title: "Backend",
    summary: "APIs, data models and services built to run in production.",
    items: ["Python", "Django & DRF", "Flask", "FastAPI", "Erlang (real-time)"],
  },
  {
    title: "Frontend & Mobile",
    summary: "Fast, accessible interfaces on the web and on device.",
    items: ["React", "Next.js (App Router)", "TypeScript", "React Native", "BeeWare"],
  },
  {
    title: "AI & Automation",
    summary: "LLMs wired into real workflows, not demos.",
    items: [
      "OpenAI & Anthropic Claude APIs",
      "Agentic workflows & tool calling",
      "RAG pipelines & vector search",
      "WhatsApp conversational AI",
    ],
  },
  {
    title: "Infrastructure",
    summary: "Shipping, hosting and keeping things up.",
    items: ["Docker & microservices", "PostgreSQL", "Redis", "Nginx Proxy Manager"],
  },
];

// ---------------------------------------------------------------------------
// Work
// ---------------------------------------------------------------------------

export type Product = {
  name: string;
  category: string;
  summary: string;
  tags: string[];
  url?: string;
  /** Screenshot in /public (e.g. "/work/autowhats.webp"). A styled preview is shown when omitted. */
  image?: string;
  /** Brand colour used for the preview mockup. */
  color: string;
};

export const products: Product[] = [
  {
    name: "AutoWhats",
    category: "SaaS · WhatsApp automation",
    summary:
      "Multi-tenant WhatsApp automation platform with AI-driven conversational flows, built for businesses that run on chat.",
    tags: ["Python", "Django", "LLM integration", "Multi-tenant"],
    url: "https://autowhats.co.zw",
    color: "#22c55e",
  },
  {
    name: "Hanna",
    category: "Conversational AI",
    summary:
      "Conversational AI engine for automated, context-aware chat experiences — the brain behind intelligent conversations.",
    tags: ["Python", "LLM integration", "Agents"],
    color: "#38bdf8",
  },
  {
    name: "StayAfrica",
    category: "Travel · Mobile",
    summary: "Cross-platform travel and booking app built for the African market.",
    tags: ["TypeScript", "React Native"],
    url: "https://stayafrica.app",
    color: "#14b8a6",
  },
];

export type ClientSite = { name: string; sector: string; url: string };

export const clientSites: ClientSite[] = [
  { name: "Slyker Tech Web Services", sector: "Software & web agency", url: "https://slykertech.net" },
  { name: "Skypax Freight", sector: "Logistics & freight", url: "https://skypaxfreight.co.zw" },
  { name: "Verity People Solutions", sector: "HR & people solutions", url: "https://veritaspeople.co.zw" },
  { name: "Innovanti", sector: "Client platform", url: "https://innovanti.co.zw" },
  { name: "Auqamel", sector: "Client platform", url: "https://auqamel.co.zw" },
];

export const industries = ["FinTech", "Travel", "Logistics", "HR", "SaaS"];

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export type Service = {
  name: string;
  price: string;
  unit?: string;
  description: string;
  includes: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    name: "Project Builds",
    price: "Quoted",
    unit: "per scope",
    description:
      "End-to-end delivery of a product or feature — from architecture to deployment.",
    includes: [
      "AI / LLM integrations",
      "WhatsApp & conversational automation",
      "Full-stack web & mobile apps",
    ],
    featured: true,
  },
  {
    name: "Remote Support",
    price: "$25",
    unit: "/ hour",
    description: "Remote technical assistance when you need an extra pair of senior hands.",
    includes: ["Debugging & code review", "Deployments & integrations", "General dev support"],
  },
  {
    name: "On-Site Support",
    price: "$60",
    unit: "/ hour",
    description: "Hands-on technical assistance for teams that need someone in the room.",
    includes: ["Infrastructure & servers", "Team pairing", "Incident response"],
  },
];

export const workflow = [
  { step: "01", title: "Talk", text: "A quick call or WhatsApp chat about what you're building and why." },
  { step: "02", title: "Scope", text: "A clear plan, timeline and quote — no surprises later." },
  { step: "03", title: "Build", text: "Iterative delivery with regular demos you can click through." },
  { step: "04", title: "Ship & support", text: "Production deployment, handover, and support after launch." },
];

// Options for the project-brief form in the Contact section.
export const brief = {
  needs: ["AI / LLM integration", "WhatsApp automation", "Web app", "Mobile app", "Technical support", "Something else"],
  budgets: ["Under $1k", "$1k – $5k", "$5k – $15k", "$15k+", "Not sure yet"],
  timelines: ["ASAP", "Within a month", "1–3 months", "Flexible"],
};

// ---------------------------------------------------------------------------
// Derived stats (kept in sync with the data above automatically)
// ---------------------------------------------------------------------------

export const stats = [
  { value: String(products.length), label: "Products in production" },
  { value: String(clientSites.length), label: "Client platforms live" },
  { value: String(industries.length), label: "Industries served" },
  { value: "E2E", label: "API → UI → deploy" },
];
