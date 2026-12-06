# Echo Esports Gaming Cafe — Build Log

Cloned from the G.O.A.T Gaming Café site and rethemed for Echo Esports Gaming Cafe, Bengaluru. A visible step up from GOAT: richer hero (layered generated arena + outline-echo headline + frequency motif), smoother section transitions, more refined gallery, Space Grotesk / Manrope / IBM Plex Mono type system, midnight-navy + deep-violet + muted-lavender identity.

## Checkpoints

- [x] **Clone** — `~/workspace/goat-gaming-cafe/` → `~/workspace/echo-esports/` (excl. node_modules/.next/out). `package.json` name set to `echo-esports` at clone time.
- [x] **Research** — browser search + echoesports.gg open (JS shell, no usable content). Ratings/hours cross-checked across directories; see VERIFICATION.md.
- [x] **Supplemental images** — 8 generated WebP (1920×1280) into `public/images/`: sup-headset-macro, sup-keyboard-macro, sup-ps5-controller, sup-mouse-macro, sup-pc-tower, sup-squad, sup-arena-crowd, sup-frequency. No text, brand palette, labelled generated.
- [x] **Real photos** — 7 supplied files converted to WebP in `public/images/real/` (echo-hall, pc-stations-blue, player-red-room, players-arena, clan-chairs, merch-wall, corsair-setup). The 8th file (image-bc3eb0ab.jpg, LEC viewing-party tickets) is design reference only — NOT published. All GOAT real/sup images deleted.
- [x] **Config** — `src/config/business.ts` fully rewritten for Echo (branches, phones, WhatsApp, per-branch hours, ratings, no prices, no specs, no games catalogue, no reviews — Google link only).
- [x] **Retheme** — tailwind tokens (navy #111827, violet #44336B, lavender #A69AC6, slate blue #627A9E, pearl #F4F2F8, graphite #242630), globals.css (frequency-wave pattern replaces hex lattice, `.echo-outline`, `.freq-bar` animation, lavender selection/focus/corners), layout.tsx (Space Grotesk/Manrope/IBM Plex Mono, metadata, JSON-LD), next.config.js basePath `/echo-esports`, sitemap/robots base URL, favicon (navy + lavender frequency bars).
- [x] **Routes** — deleted GOAT-only routes (cafe, hardware, pc-builder, pool, sim-racing, streaming, events/private). Renamed locations/jayanagar → basavanagudi, new-bel-road → shanti-nagar. Added /squad-booking. Final route list: /, /experiences, /pc-gaming, /console-gaming, /games, /locations, /locations/basavanagudi, /locations/shanti-nagar, /pricing, /booking, /squad-booking, /events, /community, /gallery, /about, /contact, /privacy.
- [x] **Content rewrite** — home (full rewrite: splash with animating frequency bars, hero with outline-echo headline, branch selector, den, 5-way experience selector, hardware showcase without specs, PS5, games enquiry teaser, pricing, community/events + Instagram, ratings block with Google link only — no invented testimonials), experiences, pc-gaming, console-gaming, games, locations, pricing, booking, events, community, gallery (data), about, contact, privacy, Nav wordmark (ECHO + frequency bars), Footer, Shared TrustStrip/FinalCta, HardwareShowcase (7 stages, no specs), ExperiencePage, BranchDetail, BookingFlow (per-branch time slots from listed hours; pass header "Echo Esports Gaming Cafe").
- [x] **Typecheck** — `npx tsc --noEmit` PASS.
- [x] **Build** — `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/echo-esports npm run build` PASS. 22 static pages, all 17 routes in out/ as flat .html (GitHub Pages serves these for clean URLs — same as GOAT/Classmates).
- [x] **Link audit** — 0 unprefixed internal hrefs across all of out/. All internal links are `next/link` with the `/echo-esports` prefix.
- [x] **Smoke test** — local static server: /, /booking.html, /pricing.html, /locations/basavanagudi.html, /gallery.html, /squad-booking.html all 200; key images 200; hero copy, ratings, branch phones and hours verified in served HTML. Zero "G.O.A.T / Jayanagar / New BEL Road" strings anywhere in out/.
- [x] **Publish zip** — `~/workspace/echo-esports.zip` re-created from the FINAL verified source; Shared.tsx inside the zip contains `Link href="/booking"`.

## Limits / known gaps
- Supplied real photos are small (512–1200px wide, as uploaded) — used at natural sizes in cards/gallery; the full-bleed hero uses the generated 1920×1280 arena illustration, captioned as generated. Real photos are featured prominently in the branch/den/gallery sections.
- 390px mobile-menu render and touch/overflow behaviour not browser-tested in this environment — Prince to check on his phone after publish (same as GOAT).
- No Lighthouse numbers, no console check.
- Hours, ratings, specs, prices, games and events are shown only as labelled in VERIFICATION.md — several are "as listed — confirm".
