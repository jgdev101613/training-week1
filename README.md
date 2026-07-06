# Loomwork — Claude Implementation Landing Page

A landing page for a fictional consulting brand ("Loomwork") that sells Claude
implementation and business workflow automation. Built as a working example
you can run locally, customize, and reuse for your actual sales page.

## Stack

- React 18 + TypeScript
- Vite (dev server + build)
- react-icons (Feather icon set)
- Plain CSS with custom properties — no UI framework, so every color/spacing
  choice is easy to find and change in `src/index.css`

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # serves the production build locally to double check it
```

The production files land in `dist/`.

## Where things live

```
src/
  index.css              → design tokens (colors, fonts, spacing) + shared utility classes
  data/content.ts         → ALL dummy copy and data (edit this first to make it real)
  hooks/useReveal.ts       → scroll-reveal animation hook (IntersectionObserver based)
  components/
    Nav.tsx                → sticky header, mobile menu
    Hero.tsx + HeroPipeline.tsx → hero section + animated "threads into Claude" diagram
    Problems.tsx            → pain point cards (the agitation section)
    Services.tsx            → "what we build" service cards
    Process.tsx              → the 4-phase engagement timeline
    Proof.tsx                 → stats band + testimonial carousel
    FAQ.tsx                    → accordion
    FinalCTA.tsx                 → closing call-to-action panel
    Footer.tsx                    → footer + disclaimer
```

## Making it real

1. **Replace copy and stats** in `src/data/content.ts` — that's the only file
   you need to touch to update headlines, service descriptions, testimonials,
   FAQ answers, and stats.
2. **Replace testimonial avatars** — currently pulled from `i.pravatar.cc`
   (random placeholder faces). Swap for real photos, or your own asset URLs.
3. **Wire up the CTA buttons** — `Book a free workflow audit` / `Book your
   free audit` currently point to `#` or `#cta`. Point them at your real
   booking link (Calendly, HubSpot, etc.) in `Hero.tsx` and `FinalCTA.tsx`.
4. **Adjust the palette** — every color is a CSS variable at the top of
   `src/index.css` under `:root`. Change `--violet-700`, `--orchid-500`, and
   `--magenta-600` to shift the whole gradient system at once.
5. **Swap the logo** — `src/components/Logo.tsx` is a small inline SVG. Drop
   in your own mark or an `<img>` tag instead.

## Notes on design choices

- Motion respects `prefers-reduced-motion` throughout (hero animation, scroll
  reveals, hover states).
- The hero diagram (`HeroPipeline.tsx`) is the signature visual: scattered
  business tools converging into a single node and re-emerging as organized
  output — a visual metaphor for the offer itself, not a stock illustration.
- Layouts are intentionally staggered (offset cards, asymmetric hero) rather
  than perfectly symmetric grids, per the brief.
