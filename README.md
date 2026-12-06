# Echo Esports Gaming Cafe

A gaming and esports café website for Echo Esports Gaming Cafe, Bengaluru — two branches (Basavanagudi and Shanti Nagar), PC gaming, PlayStation 5, casual, competitive and group gaming.

Campaign: **"FIND YOUR FREQUENCY."** Palette: Midnight Navy #111827, Deep Violet #44336B, Muted Lavender #A69AC6, Slate Blue #627A9E, Soft Pearl #F4F2F8, Graphite #242630, Pure White #FFFFFF. Fonts: Space Grotesk (display), Manrope (body), IBM Plex Mono (technical).

Built with Next.js 14 (static export), Tailwind CSS, GSAP reveals, lucide-react. No 3D/WebGL. Cloned from the G.O.A.T Gaming Café site and rethemed.

## Publish (parent agent)

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/echo-esports npm run build
```

Expected live URL: https://princee090800-cell.github.io/echo-esports/

Publish from the zip `~/workspace/echo-esports.zip` (created from the final verified source). Do not publish from any other copy.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000 (no basePath)
npm run build      # local build, no basePath
npm run typecheck  # tsc --noEmit
```

## Routes (17)

`/` · `/experiences` · `/pc-gaming` · `/console-gaming` · `/games` · `/locations` · `/locations/basavanagudi` · `/locations/shanti-nagar` · `/pricing` · `/booking` · `/squad-booking` · `/events` · `/community` · `/gallery` · `/about` · `/contact` · `/privacy`

## Content rules (standing)

- All business facts live in `src/config/business.ts` — edit there, every page follows.
- No prices, hardware specs, game catalogue, events or testimonials are shown, because none are verified — see `VERIFICATION.md`. Enquiry-only throughout.
- Every internal link must be `next/link` — never a plain `<a href="/...">` for internal routes (GitHub Pages basePath lesson from Classmates).
- Real venue photos are labelled real; generated images are labelled generated, never presented as venue photos.

## Files

- `src/config/business.ts` — branches, phones, hours, ratings, experiences, booking message.
- `src/data/gallery.ts` — gallery items with real/generated flags.
- `src/components/` — Nav (ECHO wordmark + frequency bars), Footer, Shared, HardwareShowcase, ExperiencePage, BranchDetail, BookingFlow.
- `public/images/real/` — 7 real venue photographs supplied by the owner (WebP).
- `public/images/` — 8 generated supplemental images (WebP).
- `BUILD_LOG.md` — build checkpoints. `VERIFICATION.md` — fact sources and limits.
