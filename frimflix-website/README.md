# FRIMFLIX Homepage

Updated homepage for FRIMFLIX — same jagged black "torn paper" hero/CTA
treatment, monochrome palette, and editorial layout as the current live site,
rebuilt with the new **Brand's Morning**–led content, section order, and
positioning.

Real, verified build: `npm run build` compiles clean (TypeScript + Next.js
type-checking passes) and `npm start` serves the actual rendered page — this
was tested end-to-end, not just written and assumed to work.

## Stack

- Next.js 15.5 (App Router) + React 19 + TypeScript
- Tailwind CSS
- Framer Motion (entrance + scroll-reveal animation only — kept restrained on
  purpose; see note below)
- `@fontsource/inter` + `@fontsource/space-grotesk`, self-hosted (no runtime
  call out to Google Fonts)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

No environment variables are required for the homepage itself.

## What's in this delivery vs. what isn't

This is **one page** — the homepage — matching the scope of "update the
current homepage, don't redesign the whole site." It is **not** the full
enterprise rebuild described in the longer Next.js spec (dozens of pages,
MDX blog with categories/authors/search, CMS integration, full sitemap/
robots/schema coverage across every route, multi-platform deploy configs).
That's a separate, much larger project — happy to scope it into phases the
same way we're phasing the FrimFlix CRM build, if you want it.

Specifically **not included here**:
- Individual case study pages (`/work/[slug]`) — "View Case Study" links are
  placeholders (`href="#"`) until those pages exist.
- The Brand's Morning article pages themselves — the homepage links out to
  them, but there's no blog/CMS behind them yet.
- Full JSON-LD schema, sitemap.xml, robots.txt — the homepage has real
  `<title>`, meta description, Open Graph, and Twitter card metadata (basic,
  genuinely useful SEO), but not the full AEO/schema program from the larger
  spec.
- The cinematic curtain-reveal concept from the moodboard image — a strong
  idea, but it contradicts "don't redesign the homepage"; it'd make sense as
  its own dedicated Brand's Morning landing experience later.

## Design decisions worth knowing about

- **Typography**: paired Space Grotesk (display/headlines) with Inter (body/
  UI) — both grotesk-family sans, so it reads as one considered system, not
  two competing voices. I don't have your actual brand font files, so if
  FRIMFLIX has a licensed typeface already in use on the live site, swap it
  in via `@fontsource` (if available there) or `next/font/local` with your
  own font files — the type scale and weights in `tailwind.config.ts` and the
  section components are set up to make that a drop-in swap.
- **The 6 "Featured Work" and 7 "Insights" cards** use grayscale gradient
  placeholders where real photography/screenshots should go — I didn't fake
  stock-photo-style imagery for projects/articles that don't exist yet.
  Swap the `tones` array in `components/sections/FeaturedWork.tsx` for real
  `next/image` calls once you have the assets.
- **Copy for the 6 project descriptions and 7 article headlines** is written
  to sound like real editorial/portfolio copy in FRIMFLIX's voice, but it's
  illustrative — replace with your actual project and article content.
- **Motion is intentionally restrained**: a page-load reveal on the hero, and
  a quiet scroll-triggered fade/rise on each section as it enters view.
  Nothing more — the brief's own reference screenshot is a quiet, confident
  design, and stacking on more animation than that would work against it,
  not for it. `prefers-reduced-motion` is respected globally.
- **Known dependency advisories**: `npm audit` flags `postcss`/`sharp`
  vulnerabilities that come bundled inside Next.js 15.5's own toolchain, not
  from a direct dependency choice here. `npm audit fix --force` would
  downgrade Next.js to v9, which is not a fix — it's tracked as a known item
  to revisit when Next.js ships an update with patched sub-dependencies.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Composes all homepage sections
  globals.css        Base styles + torn-panel signature shape (clip-path)
components/
  ui/                Container, Button, TornPanel primitives
  sections/          Nav, Hero, BrandsMorning, Services, FeaturedWork,
                      Insights, Stats, Expertise, FinalCta, Footer
lib/
  content.ts         All copy/content data, separated from presentation
```

To edit copy, start in `lib/content.ts` — almost nothing else needs to
change for a content update.
