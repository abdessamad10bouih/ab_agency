# The AB Agency — website

Next.js (App Router) + Tailwind CSS v4 + GSAP.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

```
public/img, public/v     images and videos
src/app/                 layout, page, global CSS (theme colors + fonts)
src/components/layout/   Intro loader, Nav, Cursor, ScrollReveal
src/components/sections/ one file per page section (+ small helpers)
src/components/ui/       shared pieces: Button, Section, Typography, Marquee…
src/data/                all copy and lists (edit text here)
src/lib/                 GSAP setup + reveal() helper
legacy/index.html        the original single-file site, kept for reference
```

## Conventions

- Keep every file under 150 lines.
- Style with Tailwind classes. Colors come from two warm ramps in `globals.css`:
  light (`paper`, `card`, `raised`, `ink`, `soft`, `muted`) and dark (`night`, `night-card`,
  `night-raised`, `cream`, `cream-soft`, `cream-muted`). Lime is the one accent; indigo is
  reserved for the contact section, the loader and the service group labels.
- Type: Space Grotesk for everything (headlines at weight 500 with tight tracking),
  Geist Mono for small tags and timecodes. Icons come from `lucide-react` at 16–18px, stroke 1.5.
- Spacing stays on the 4px grid (standard Tailwind steps); hairlines are `border-ink/10`.
- Animate with GSAP (`@/lib/gsap`). To fade an element in on scroll, spread `{...reveal(delay)}` on it.
- Don't put Tailwind `translate-*` / `scale-*` / `rotate-*` classes on elements GSAP animates —
  set the starting transform with an inline `style` instead.
