# Portfolio

Personal portfolio for Moreblessing Nyemba — full-stack engineering, AI/LLM
integrations, and project work. Built with Next.js (App Router) and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All copy and data lives in **`src/lib/data.ts`** — components only render it:

| Export | What it drives |
| --- | --- |
| `site` | Canonical URL, SEO title/description, keywords |
| `profile` | Hero headline, intro, about text, roles, focus areas |
| `contact`, `socials` | WhatsApp / phone / email links, footer + JSON-LD |
| `navLinks` | Header & footer navigation |
| `products`, `clientSites`, `industries` | Work section |
| `stack` | Stack section |
| `services`, `workflow` | Services & "How a project runs" |
| `stats` | Derived automatically from the data above |

## Structure

- `src/app` — layout, page, SEO routes (`sitemap.ts`, `robots.ts`, `manifest.ts`,
  `opengraph-image.tsx`, `icon.svg`), 404 page
- `src/components` — page sections and UI primitives
- `src/lib/data.ts` — all content

## Deploying to Vercel

1. Push the repo to GitHub and import it at [vercel.com/new](https://vercel.com/new).
   Framework preset **Next.js** is detected automatically — no build settings needed.
2. (Optional) Add `NEXT_PUBLIC_SITE_URL` under *Settings → Environment Variables*
   (see `.env.example`). If unset, Vercel's production domain is used automatically.
3. Add the custom domain (e.g. `morebnyemba.slykertech.net`) under *Settings → Domains*
   and create the CNAME record Vercel shows you at your DNS provider.

The site is fully static, ships security headers (`next.config.ts`), a generated
Open Graph image, sitemap, robots.txt, web manifest and Person JSON-LD.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
