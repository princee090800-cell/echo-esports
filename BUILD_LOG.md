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

## REDESIGN 2026-12-06 — new unique design (Prince rejected v1 as a copy of G.O.A.T)

Reason: Prince rejected the first Echo site as a copy of the G.O.A.T site. He did not ask for a copy. Same repo, same 17 routes, same live URL — redesigned in place. NOT published; local verified build only, zip `~/workspace/echo-esports-redesign.zip` for the parent to publish.

### Patterns deliberately NOT reused (verified against the actual v1 files before coding)
- Diagonal coloured hero panel (violet, rotated ~18deg) + speed-lines
- Full-bleed hero image with dark gradient overlays and bottom-left headline stack
- Corner-bracket buttons (`.btn-corner` / `.btn-corner-light`)
- TrustStrip 4-cell stat band
- 2-column branch cards with 16/9 image top + "01 / 02" badge
- Tabbed experience selector (image left 7 cols, text right 5 cols)
- 7-stage HardwareShowcase with SVG annotation lines
- Split PS5 section (text left, image right)
- Ticket-style pricing cards (dashed border, "Admit one · Echo")
- Community/events empty-state box + 3-col Instagram grid
- Centred ratings band
- Location cards + Google Maps iframe (map kept only on Locations/Contact/Branch pages, restyled)
- FinalCta with hex-bg pattern and "Ready to tune in?" headline
- SectionHeading eyebrow + huge display heading pattern
- fade-up (translate-y) reveals everywhere
- max-w-7xl container + py-16/lg:py-24 section rhythm (replaced by editorial rail + rule-divided sections)

### New design system
- Same palette (Midnight Navy #111827, Deep Violet #44336B, Muted Lavender #A69AC6, Slate Blue #627A9E, Soft Pearl #F4F2F8, Graphite #242630, White) applied fresh: soft-pearl-dominant light sections with navy ink, lavender as the single accent, deep violet reserved for the finale/CTA. Same fonts (Space Grotesk / Manrope / IBM Plex Mono) with a new hierarchy: oversized index numbers, mono labels, smaller display type with more air.
- New hero: pearl field, large interactive canvas frequency-wave reacting to the mouse, oversized "FIND YOUR FREQUENCY." type, the outline-echo treatment used in a NEW way (the word ECHO stacked at decreasing opacity down the right rail, and doubled in the footer), real photo as a FRAMED editorial plate (offset frame, caption rail, mono metadata) — never a full-bleed background.
- New layout system: 12-col editorial grid with sticky side rails / offset columns, numbered list-rows instead of cards, horizontal slide-in + wave reveals instead of fade-ups, pill buttons (rounded-full) instead of corner brackets, marquee ticker, horizontal scroll strips (gallery, setup), giant outline ECHO in the footer, branch index, mono link columns.
- New CSS in globals.css: `.slide-in`, `.wave-reveal`, `.marquee-track`, `.plate-frame`, `.btn-pill`, `.echo-outline-faint`, `.hstrip`. Deleted/stopped: `.btn-corner`, `.btn-corner-light`, `.speed-lines`, `.hex-bg`, `.hex-bg-light`, `.mask-line`, `.fade-up`, `.hero-img-in`, `.scroll-hint`, `.draw-line`, `.ticket-edge`, `.pixel-bg`. KEPT: `.freq-bar` (Wordmark depends on it), `.echo-outline`, `.wave-bg` (splash only), `.press-start`, `.blink`.
- KEPT UNCHANGED: the motion logo — `Wordmark` in Nav.tsx verbatim (frequency-bars ECHO wordmark); `src/config/business.ts` facts; the 17 routes, basePath /echo-esports, package.json name "echo-esports"; real photos + generated supplementals + labelling; honesty rules (no prices, no specs, no catalogue, no invented events/testimonials, "as listed — confirm" labels); splash ~1s session-once; 5-step booking -> player pass "BOOKING REQUEST — NOT CONFIRMED" -> WhatsApp, branch-first with BRANCH_STORAGE_KEY; all internal links next/link; mobile menu outside header, solid full-screen, no backdrop-blur.
- Nav restyled around the untouched Wordmark: pearl header, navy text, pill Book button; wordmark sits on a navy chip. Footer: giant outline ECHO (solid + outline, stacked), branch index list-rows, mono columns.

### New features (all in src/components/Features.tsx unless noted)
1. "Find your frequency" matcher — 3 quick picks (vibe Casual/Competitive/Squad; style PC/PS5/Group; branch) -> recommends experience + branch + booking CTA. Client-side only. Home §01 + /experiences.
2. Branch comparison — Basavanagudi vs Shanti Nagar side-by-side table (hours, phone, rating, address, floor) with "pick your arena" toggle that writes BRANCH_STORAGE_KEY and carries into booking. Home §02 + /locations.
3. Squad builder — size 2–8 -> recommended setup (PC row / PS5 lounge / group booking) + squad booking CTA. Home §06 + /squad-booking.
4. Interactive hero frequency-wave canvas — 5 mouse-reactive wave lines, requestAnimationFrame, disabled for reduced motion. Home hero.
5. "How it works" 3-step booking timeline + FAQ accordion (answers only from verified facts). Home §07, /booking, /pricing.
6. "Request a title" game-request enquiry -> WhatsApp (reuses gameRequestGenres). Home games section + /games.
7. Marquee ticker — "FIND YOUR FREQUENCY • YOUR GAME. YOUR SQUAD. YOUR ARENA • …" Home, under hero.
8. Sticky "Book" CTA — follows scroll on mobile (appears after 420px, hidden on /booking and /squad-booking). Added to layout.tsx.

### What changed per page
- `/` — full rewrite: wave hero + framed plate, marquee, at-a-glance list-rows, matcher, branch compare, offset-column "den" with plates, experiences as list-rows, setup strip, pricing as enquiry rows, squad builder, how-it-works + FAQ, game request, gallery horizontal strip, community/events as index rows, ratings as list rows, locations as index rows, violet finale.
- `/experiences` — list-rows + matcher. `/pc-gaming`, `/console-gaming` — via restyled ExperiencePage (pearl PageHead + framed plate + list-rows). `/games` — GameRequestForm page. `/locations` — BranchCompare + index rows + map. `/locations/*` — restyled BranchDetail (PageHead + plate + list-rows + contact rail + map). `/pricing` — enquiry rate-request rows + HowItWorks + FAQ. `/booking` — flow in a rounded panel with sticky HowItWorks rail + FAQ. `/squad-booking` — SquadBuilder above the flow. `/events`, `/community` — honest index-row empty states (no dashed box, no 3-col IG grid). `/gallery` — asymmetric mosaic (first plate wide, offsets) + generated supplementals as a horizontal strip. `/about`, `/contact` — PageHead + list-rows; contact keeps both branch maps (desktop) / map (mobile). `/privacy` — numbered list-rows, content unchanged.
- `HardwareShowcase` — 7-stage annotated showcase replaced by a horizontal scroll strip of plates + selected note. `BookingFlow` — pill stepper timeline, pill chips/fields, player pass restyled as a clean bordered panel with a violet rail (no dashed ticket). `Shared.tsx` — Reveal now slides horizontally; SectionHeading is an editorial rule + index + smaller display type; new PageHead; TrustStrip is now numbered list-rows; FinalCta is deep violet with giant outline ECHO and headline "Find your frequency. Then play."
- No new images were needed — all existing real + generated images reused. No 3D/WebGL/Three.js anywhere.

### Verification (redesign)
- [x] `npx tsc --noEmit` PASS (one fix: GameRequestForm genre state typed as string).
- [x] `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/echo-esports npm run build` PASS — 22 static pages.
- [x] All 17 routes present in out/ as flat .html.
- [x] Link audit (Python, exact match) — 0 unprefixed internal hrefs across out/.
- [x] Smoke test (local static server, out/): index, booking, pricing, locations/basavanagudi, gallery, squad-booking, experiences, games, locations, contact all 200; images echo-hall / sup-arena-crowd / merch-wall / sup-frequency all 200.
- [x] Content verified in built output: "Three picks", "Basavanagudi vs Shanti Nagar", "How many in your squad", "How do I book a session", "Request a title", "Pick your arena", "FIND YOUR FREQUENCY" in HTML; "Booking request — not confirmed" in the client JS chunk (renders at booking step 5).
- [x] Old classes absent from src (only comments mention them); no literal "G.O.A.T / Jayanagar / New BEL Road / Ready to tune in?" strings in out/ HTML (earlier grep hits in JS chunks were regex-dot false positives on minified code).
- [x] Publish zip — `~/workspace/echo-esports-redesign.zip` created from the FINAL verified source (src/, public/, next.config.js, package.json, README, VERIFICATION.md, BUILD_LOG.md; no node_modules/.next/out). Inside the zip, Shared.tsx contains `Link href="/booking"` and package.json name is "echo-esports".
- VERIFICATION.md unchanged — no business fact changed.

## Limits / known gaps
- Supplied real photos are small (512–1200px wide, as uploaded) — used at natural sizes in cards/gallery; the full-bleed hero uses the generated 1920×1280 arena illustration, captioned as generated. Real photos are featured prominently in the branch/den/gallery sections.
- 390px mobile-menu render and touch/overflow behaviour not browser-tested in this environment — Prince to check on his phone after publish (same as GOAT).
- No Lighthouse numbers, no console check.
- Hours, ratings, specs, prices, games and events are shown only as labelled in VERIFICATION.md — several are "as listed — confirm".
- REDESIGN limits: 390px render, mobile sticky-Book CTA, frequency-wave canvas touch behaviour and horizontal-overflow behaviour were not browser-tested here (no live browser in this environment) — Prince / parent to check on his phone after publish. The matcher/branch-compare/squad-builder logic is client-side only and was verified by build + content checks, not by clicking through in a browser.
