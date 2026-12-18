# Lane Nine

Lane Nine is the website for an after-dark swimming club open until midnight—built around a bold night-navy, coral, butter, and violet editorial palette. Every band pairs oversized condensed typography and handwritten marker notes with smooth, scroll-driven choreography, from the opening counter preloader and pinned hero to the liquid SVG seams, interactive timetable, drag-and-snap swimmer carousel, and cursor-tracking Roll Call directory.

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript 7 (strict)
- **Bundler:** Vite 8 (`@vitejs/plugin-react`)
- **Motion:** GSAP 3 (ScrollTrigger) & Lenis smooth scroll
- **Linting:** oxlint
- **Styling:** Plain modular CSS with self-hosted WOFF2 webfonts

## Main Features

- **Preloader & Fixed Rail:** Full-screen `00 → 100` entrance counter synced to the hero timeline, plus a fixed left rail with a live clock, water temperature, scroll-linked depth readout, canvas wave meter, and back-to-top lifebuoy.
- **Header & Circular Menu Overlay:** Scroll-aware stacked wordmark, adaptive `Book a lane` action pill, and full-screen forest-navy menu overlay opening radially with keyboard Escape support.
- **Pinned Hero:** Expanding rounded photo frame with letter-by-letter display typography, self-drawing marker swash, and next-splash conditions bar that dims as the manifesto panel rides over it.
- **Manifesto & Photo Pile:** Scroll-scrubbed word-by-word text reveal followed by a pinned stage where six night-graded photo cards swing and settle into a stacked pile.
- **Headline Mosaic & Stats Strip:** Giant display type with inline expanding photo pills, followed by a four-column club figures strip that counts up on view (`25 m`, `28.4°`, `1,100`, `00:00`).
- **Tonight Timetable:** Capsule-revealed coral schedule with tabbed views (`Swims`, `Lane log`, `Events`), animated fill bars, `Tonight` badge, and edge-to-edge hover wipes.
- **Liquid Seams:** Scroll-driven SVG metaball transitions with a goo filter separating the timetable, crew, and house rules sections.
- **The Night Crew Carousel:** Scroll-snap portrait carousel supporting mouse drag, touch swipe, arrow buttons, and arrow keys, paired with a floating `Drag` cursor.
- **House Rules:** Sticky poolside aside alongside numbered editorial lists (`01`–`03`) and a handwritten marker pull-quote.
- **The Roll Call:** Five-column numbered directory of 40 regulars behind an outlined `40` watermark, with a cursor-trailing tilted photo preview card.
- **Contact Footer & Velocity Marquee:** Curved panel lift revealing a full-bleed midnight quote, wavy butter email underline, venue blocks, scroll-velocity-reactive marquee, and footer credit.

## Getting Started

```bash
npm install
npm run dev
```

Available scripts:

- `npm run dev` — Start the local Vite development server
- `npm run build` — Run TypeScript type checking and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run lint` — Run `oxlint`
- `npm run clean` — Remove the `dist/` directory

## Project Structure

```text
public/
  favicon.svg         # Lifebuoy site favicon
  humans.txt          # Credits file
  fonts/              # Self-hosted WOFF2 fonts & license files
  img/                # Optimized WebP photography
src/
  components/         # Section and UI components (Preloader, Rail, Header, Hero, Manifesto, Mosaic, Stats, Sessions, Regulars, Club, Fifty, Contact, Media, Seam)
  lib/                # Lenis/GSAP setup, text split helpers, SVG metaball seam engine
  styles/             # Modular CSS stylesheets imported in cascade order
  App.tsx             # Page section composition
  content.ts          # All site copy, figures, schedules, and media slots
  main.tsx            # Application entry point
index.html            # HTML shell and metadata
vite.config.ts        # Vite configuration
tsconfig.json         # Strict TypeScript configuration
.oxlintrc.json        # oxlint configuration
```

## Credits

- **Typography:** Big Shoulders Display, Schibsted Grotesk, and Space Mono (SIL Open Font License), and Permanent Marker (Apache License 2.0). Full license texts are bundled alongside the font files in `public/fonts/`.
- **Photography:** Curated WebP club photography bundled in `public/img/` with CSS night-grading overlays.

Designed and built by Alyan Hassan
