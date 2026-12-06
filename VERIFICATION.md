# Echo Esports Gaming Cafe — Verification

Every fact on the site, its source, and whether it is verified. Nothing on the site is invented; anything not verified is labelled on the page as "as listed — confirm" or "enquire".

## Branches — verified (brief + public directories)

| Fact | Basavanagudi | Shanti Nagar |
|---|---|---|
| Address | 4th and 5th Floor, 1, National High School Road, near National High School, Vishweshwarapura, Basavanagudi, Bengaluru 560004 | 3rd Floor, H.R.B. Chambers, Andree Road, Bheemanna Garden, Shanthi Pura, Shanti Nagar, Bengaluru 560027 |
| Phone | +91 99645 59967 (wa.me/919964559967) | +91 96322 68188 (wa.me/919632268188) |
| Rating (shown) | 5.0 | 4.9 |
| Rating sources | Brief 5.0; LyfSkills 5.0 (753); Justdial 5.0 (759); GamingNation 5.0 (592) | Brief 4.9; GamingNation 4.8 (121); Justdial 4.9 (171) |
| Review counts | Vary by source (754 brief / 753 / 759 / 592) — **count NOT shown** | Vary by source (204 brief / 121 / 171) — **count NOT shown** |

## Hours — UNVERIFIED / conflicting (shown as listed — confirm)

- **Basavanagudi:** brief says 9:00 AM–10:00 PM; KHEL-O says 11:00 AM–11:00 PM; ElloPages says "Open 24 hours"; GamingNation says 11 AM–11 PM with late-night till 2 AM Fri/Sat. Site shows the brief's 9:00 AM–10:00 PM and labels it "as listed — confirm".
- **Shanti Nagar:** brief says 8:30 AM–10:30 PM. Site shows that, labelled "as listed — confirm".
- Booking time slots are computed from each branch's listed hours (hourly, last start one hour before closing). Preferred times only.

## Official site & social

- Existing site https://echoesports.gg/ — crawled 2026-12-06: JavaScript shell ("LATEST NEWS / FEATURED RAIDER / FEATURED VIDEOS"), no usable content. No prices, specs, games or events could be taken from it. Linked as the official site; nothing hotlinked from it.
- Instagram @gaming_ki_dukaan — https://www.instagram.com/gaming_ki_dukaan/ (no follower count shown). Linked only; no assets taken from Instagram.
- Google Business listing: https://share.google/cvR7EGDiaPzYUDAyQ — linked for ratings/reviews.
- Magicpin pages exist for both branches — not downloaded or hotlinked.

## Experiences — confirmed

PC gaming, PlayStation 5 gaming, casual gaming, competitive gaming, group gaming (from the brief). Anything else — food service, tournaments, memberships, racing simulator, pool, streaming, PC building/hardware sales — is **not** advertised; where mentioned it is labelled "coming soon — enquire" / "not confirmed".

## NOT on the site (deliberately)

- **Hardware specs:** none published for Echo. Third-party directory claims (GamingNation: RTX 4060/4070 Ti, 240Hz BenQ Zowie) are directory claims, not owner-confirmed — GamingNation itself warns "Exact prices change. Do not rely on any article... Contact Echo directly." No GPU/CPU models, refresh rates or station counts anywhere on the site.
- **Pricing:** no rates in the brief and none on the official site. Directory price ranges (₹60–150/hr, ₹400/6hrs) are NOT used. Every pricing surface says "Enquire for current rates". No calculator.
- **Game catalogue:** only titles confirmed from the official site/Instagram — none confirmed. Screen content in venue photos is NOT treated as a catalogue. Games page is enquiry-only.
- **Events/tournaments:** none confirmed. Honest empty state on /events and home; no prize pools, dates or sponsors invented.
- **Testimonials:** no genuine review quotes are available for Echo (unlike G.O.A.T, whose official site quoted Google reviews). The site shows ratings + a Google link only.
- **Live occupancy, memberships, brand partnerships:** not shown.

## Images

- **Real (7, supplied by Prince, converted to WebP):** echo-hall.webp (512×415, dark-blue PC hall — likely Echo's own venue), pc-stations-blue.webp (640×960), player-red-room.webp (640×427), players-arena.webp (640×662), clan-chairs.webp (1200×800), merch-wall.webp (1200×800), corsair-setup.webp (2400×1600 — Corsair product setup; used as hardware/setup imagery, NOT labelled a venue photo). Captions say "venue photographs supplied by the owner"; no photo is assigned to a specific branch (location unconfirmed).
- **Generated (8, 1920×1280 WebP):** sup-headset-macro, sup-keyboard-macro, sup-ps5-controller, sup-mouse-macro, sup-pc-tower, sup-squad, sup-arena-crowd, sup-frequency. No text, brand palette. Labelled as generated, never as venue photos.
- **NOT published:** image-bc3eb0ab.jpg (League of Legends LEC "VIEWING PARTY" tickets, GIANTX) — design reference only for the player-pass/ticket aesthetic; never published as an Echo venue photo or event.
- **Limitation:** supplied real photos are small (512–1200px as uploaded). The full-bleed hero uses the generated 1920×1280 arena illustration (captioned as generated); real photos are shown at natural sizes in cards/gallery.

## Build verification (2026-12-06)

- `npx tsc --noEmit` — PASS.
- `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/echo-esports npm run build` — PASS, 22 static pages.
- All 17 routes present in out/ (flat .html — GitHub Pages serves these for clean URLs, same as GOAT/Classmates).
- 0 unprefixed internal hrefs across out/ (every internal link is `next/link` with `/echo-esports` prefix).
- Local static-server smoke test: /, /booking, /pricing, /locations/basavanagudi, /gallery, /squad-booking all 200; key images 200; hero copy, ratings, phones and hours verified in served HTML.
- Zero "G.O.A.T / Jayanagar / New BEL Road" strings anywhere in out/.
- Publish zip re-created from final verified source; Shared.tsx inside the zip contains `Link href="/booking"`.
- Not browser-tested: 390px mobile-menu render, touch behaviour, horizontal overflow, console, Lighthouse — Prince to check on his phone after publish.
