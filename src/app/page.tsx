"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, Phone, Star, MessageCircle, X, ChevronLeft, ChevronRight } from "lucide-react";
import { business } from "@/config/business";
import { reportedGames, gameTileVisuals } from "@/data/games";
import { galleryItems } from "@/data/gallery";
import { Reveal, ChapterHead, FinalCta, CinematicImage } from "@/components/Shared";
import { BranchCompare, SquadBuilder, HowItWorks, Faq, GameRequestForm } from "@/components/Features";

type GameFilter = "All" | "PC" | "PlayStation 5" | "Multiplayer";

export default function HomePage() {
  const [intro, setIntro] = useState(false);
  const [gameFilter, setGameFilter] = useState<GameFilter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("echo-intro");
    if (!reduced && !seen) {
      setIntro(true);
      sessionStorage.setItem("echo-intro", "1");
      const t = setTimeout(() => setIntro(false), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const realPhotos = galleryItems.filter((g) => g.real);
  const games = useMemo(() => {
    if (gameFilter === "All") return reportedGames;
    if (gameFilter === "PC") return reportedGames.filter((g) => g.platform.includes("PC"));
    if (gameFilter === "PlayStation 5") return reportedGames.filter((g) => g.platform.includes("PlayStation"));
    return reportedGames.filter((g) => g.players.toLowerCase().includes("squad") || g.players.toLowerCase().includes("5v5") || g.players.toLowerCase().includes("versus"));
  }, [gameFilter]);

  const lbPrev = () => setLightbox((i) => (i === null ? null : (i - 1 + realPhotos.length) % realPhotos.length));
  const lbNext = () => setLightbox((i) => (i === null ? null : (i + 1) % realPhotos.length));

  return (
    <>
      {intro && (
        <div className="press-start fixed inset-0 z-[95] flex flex-col items-center justify-center bg-ink" aria-hidden="true">
          <div className="wave-bg absolute inset-0 opacity-70" />
          <div className="relative flex flex-col items-center">
            <span className="flex h-16 items-end gap-1.5" aria-hidden="true">
              {[18, 34, 52, 26, 40].map((h, i) => (
                <span key={i} className="freq-bar w-2 rounded-full bg-brass" style={{ height: h, animationDelay: `${i * 0.1}s` }} />
              ))}
            </span>
            <p className="mt-5 font-display text-5xl font-semibold uppercase tracking-wide text-bone">Echo</p>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.4em] text-bone/70">Esports · Bengaluru</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.35em] text-bone">Find your frequency<span className="blink">_</span></p>
          </div>
        </div>
      )}

      {/* HERO — full-screen REAL venue photo, heavy dark cinematic overlay +
          grain + slow Ken Burns. The photo is small (512px), so the overlay
          and grain carry the softness; it is never captioned as anything else. */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/images/real/echo-hall.webp" alt="" fill priority className="ken-burns object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
          <div className="grain absolute inset-0 opacity-[0.14]" />
        </div>
        <div className="relative mx-auto flex w-full max-w-wide flex-1 flex-col justify-end px-4 pb-10 pt-32 sm:px-6 lg:px-10">
          <p className="eyebrow text-brass">Echo Esports Gaming Cafe — Bengaluru</p>
          <h1 className="hero-display mt-5 max-w-5xl text-[clamp(3.2rem,10vw,8.5rem)] font-semibold text-bone">
            Your game.<br />
            <span className="text-brass">Your arena.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/85">
            Experience competitive gaming, incredible setups and a community that shares your passion. Welcome to Echo Esports.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/booking" className="btn-solid">Book your session <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/gaming" className="btn-ghost">Explore the arena</Link>
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-bone/20 pt-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-bone/75">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brass" aria-hidden="true" /> Basavanagudi / Shanti Nagar — Bengaluru</span>
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" /> Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-brass" aria-hidden="true" /> {business.hoursListed} — as listed, confirm</span>
            <span className="ml-auto hidden items-center gap-2 text-bone/50 md:flex">Scroll ↓</span>
          </div>
          <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-bone/40">Hero photograph: real venue photograph, supplied by the owner</p>
        </div>
      </section>

      {/* HIGHLIGHTS — hairline-divided strip, verified only. No stat band (v1), no list-rows (v2). */}
      <section aria-label="Echo at a glance" className="border-b border-line">
        <div className="mx-auto grid max-w-wide grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
          {[
            { k: "01", t: "Two locations", d: "Basavanagudi & Shanti Nagar, Bengaluru" },
            { k: "02", t: "PC Gaming", d: "Rows of stations, ranked-ready rooms" },
            { k: "03", t: "PlayStation 5", d: "Console sessions for your squad" },
            { k: "04", t: "Group gaming", d: "Squad sessions, side by side" },
            { k: "05", t: "Community & events", d: "Announcements on Instagram first" },
          ].map((h) => (
            <div key={h.k} className="bg-ink px-6 py-8">
              <p className="font-mono text-xs font-bold text-brass">{h.k}</p>
              <p className="display mt-3 text-xl font-semibold text-bone">{h.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-ash">{h.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GAMING EXPERIENCE PREVIEW — three large cinematic blocks, alternating.
          Distinct image compositions per block; no tabbed selector (v1), no list-rows (v2). */}
      <section className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <ChapterHead chapter="01 / 08" kicker="Gaming experience" title="Three ways in." accent="Pick your setup. The arena does the rest." copy="PC, PlayStation 5 or squad — each with its own room, its own rhythm, its own booking path." />
        <div className="mt-14 space-y-20">
          <article id="preview-pc" className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal><CinematicImage src="/images/real/pc-stations-blue.webp" alt="Real venue photograph: a row of PC gaming stations with blue and red lighting and headsets on stands" caption="PC Gaming" meta="Real venue photo · 01 / 03" ratio="aspect-[16/9]" /></Reveal>
            </div>
            <div className="lg:col-span-4">
              <Reveal delay={100}>
                <p className="font-mono text-xs font-bold text-brass">01 — PC Gaming</p>
                <h3 className="display mt-3 text-3xl font-semibold text-bone">The ranked room.</h3>
                <p className="mt-3 text-base leading-relaxed text-ash">High-performance PC gaming in Echo&apos;s dark-blue halls — rows of stations built for ranked grinds, squad nights and long sessions. Hardware specs are not published — enquire to confirm the setup at your branch.</p>
                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">Solo or squad · Specs not published — enquire</p>
                <Link href="/gaming#pc-gaming" className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bone underline underline-offset-4">Explore PC Gaming <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
          </article>
          <article id="preview-ps5" className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4 lg:order-1">
              <Reveal>
                <p className="font-mono text-xs font-bold text-brass">02 — PlayStation 5</p>
                <h3 className="display mt-3 text-3xl font-semibold text-bone">The console den.</h3>
                <p className="mt-3 text-base leading-relaxed text-ash">Console gaming on PlayStation 5 — big-screen sessions with your squad. Lounge details and game availability are confirmed by the café for your session.</p>
                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">1–4 players · Confirm availability per branch</p>
                <Link href="/gaming#playstation-5" className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bone underline underline-offset-4">Explore PlayStation 5 <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
            <div className="lg:order-2 lg:col-span-8">
              <Reveal delay={100}><CinematicImage src="/images/sup-ps5-controller.webp" alt="Black PlayStation 5 controller with lavender rim light — generated illustration" caption="PlayStation 5" meta="Generated illustration · 02 / 03" ratio="aspect-[16/9]" /></Reveal>
            </div>
          </article>
          <article id="preview-squad" className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal><CinematicImage src="/images/real/players-arena.webp" alt="Real venue photograph: two players gaming on PCs in a bright arena" caption="Squad Gaming" meta="Real venue photo · 03 / 03" ratio="aspect-[16/9]" /></Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <p className="font-mono text-xs font-bold text-brass">03 — Squad Gaming</p>
                <h3 className="display mt-3 text-3xl font-semibold text-bone">Bring your squad.</h3>
                <p className="mt-3 text-base leading-relaxed text-ash">Group sessions with friends side by side — book together and play together. Larger groups mention it in the booking notes and the café confirms the setup.</p>
                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">2–6+ players · Groups of 6+ — mention in notes</p>
                <Link href="/gaming#squad-gaming" className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bone underline underline-offset-4">Explore Squad Gaming <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
          </article>
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/gaming" className="btn-solid">All gaming experiences <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/booking" className="btn-ghost">Book a session</Link>
        </div>
      </section>

      {/* POPULAR GAMES PREVIEW — typographic tiles + filters. No key art;
          abstract generated visuals labelled as illustrations. */}
      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <ChapterHead chapter="02 / 08" kicker="Games library" title="What do you want to play?" accent="Ask first. The branch confirms it." copy="No catalogue is claimed here. These titles are reported by third-party directories — every one is enquiry-only until the branch confirms it." />
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter games">
            {(["All", "PC", "PlayStation 5", "Multiplayer"] as GameFilter[]).map((f) => (
              <button key={f} type="button" onClick={() => setGameFilter(f)} aria-pressed={gameFilter === f} className={`border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${gameFilter === f ? "border-bone bg-bone text-ink" : "border-lineStrong text-bone hover:border-bone"}`}>{f}</button>
            ))}
          </div>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {games.slice(0, 6).map((g) => (
              <article key={g.title} className="group relative overflow-hidden bg-ink">
                <div className="relative h-44 overflow-hidden">
                  <Image src={gameTileVisuals[g.genre] ?? "/images/sup-frequency.webp"} alt={`${g.genre} — abstract generated illustration, not official game artwork`} fill className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <span className="absolute left-4 top-4 border border-bone/40 bg-ink/70 px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.18em] text-bone">{g.status === "reported" ? "Reported — enquire to confirm" : "Unconfirmed — enquire"}</span>
                </div>
                <div className="px-5 py-5">
                  <h3 className="display text-2xl font-semibold text-bone">{g.title}</h3>
                  <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">{g.genre} · {g.platform} · {g.players}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ash2">{g.source}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/games" className="btn-solid">Open the full library <ArrowRight className="h-4 w-4" /></Link>
            <p className="text-sm text-ash">Tekken 8 is not confirmed anywhere — it is listed as unconfirmed, not as available.</p>
          </div>
        </div>
      </section>

      {/* INSIDE ECHO — asymmetrical editorial gallery + lightbox */}
      <section className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <ChapterHead chapter="03 / 08" kicker="Inside Echo Esports" title="Off the screen." accent="The venue, in its own photographs." copy="Real venue photographs first, supplied by the owner. Generated supplementals are labelled as generated, never presented as the venue. Tap any photograph to view it large." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {realPhotos.map((g, i) => (
            <button key={g.src} type="button" onClick={() => setLightbox(i)} className={`group relative block text-left ${i === 0 ? "sm:col-span-2 lg:col-span-7" : i === 1 ? "lg:col-span-5 lg:mt-16" : i === 2 ? "lg:col-span-4" : i === 3 ? "lg:col-span-4 lg:-mt-8" : "lg:col-span-4 lg:mt-8"}`} aria-label={`View ${g.caption} large`}>
              <span className="block overflow-hidden">
                <Image src={g.src} alt={g.alt} width={1000} height={750} className={`${i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"} w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]`} sizes="(max-width: 1024px) 100vw, 50vw" />
              </span>
              <span className="mt-2 flex items-baseline justify-between gap-2 border-b border-line pb-3 pt-2">
                <span className="font-display text-base font-semibold uppercase text-bone"><span className="mr-2 font-mono text-xs font-bold text-brass">{String(i + 1).padStart(2, "0")}</span>{g.caption}</span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ash">Real venue photo</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-8 text-sm text-ash">Photographs are real venue photographs supplied by the owner. A photo is never assigned to a specific branch — the café confirms which branch a photo was taken in.</p>
        <Link href="/gallery" className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bone underline underline-offset-4">Full gallery <ArrowRight className="h-4 w-4" /></Link>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[95] flex flex-col bg-ink/97" role="dialog" aria-modal="true" aria-label="Photograph viewer">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-ash">{realPhotos[lightbox].caption} — Real venue photo · {lightbox + 1} / {realPhotos.length}</p>
            <button type="button" onClick={() => setLightbox(null)} aria-label="Close viewer" className="grid h-11 w-11 place-items-center border border-lineStrong text-bone"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-8 sm:px-16">
            <button type="button" onClick={lbPrev} aria-label="Previous photograph" className="absolute left-2 z-10 grid h-11 w-11 place-items-center border border-lineStrong bg-ink/80 text-bone sm:left-4"><ChevronLeft className="h-5 w-5" /></button>
            <Image src={realPhotos[lightbox].src} alt={realPhotos[lightbox].alt} width={1200} height={900} className="max-h-[75vh] w-auto max-w-full object-contain" sizes="90vw" />
            <button type="button" onClick={lbNext} aria-label="Next photograph" className="absolute right-2 z-10 grid h-11 w-11 place-items-center border border-lineStrong bg-ink/80 text-bone sm:right-4"><ChevronRight className="h-5 w-5" /></button>
          </div>
          <p className="pb-6 text-center text-sm text-ash">{realPhotos[lightbox].alt}</p>
        </div>
      )}

      {/* COMMUNITY / REVIEWS + BRANCH COMPARE */}
      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <ChapterHead chapter="04 / 08" kicker="Community & reviews" title="What players say." accent="Straight from Google — nothing quoted here." copy="Ratings as listed on Google. Review counts vary by source, so no count is shown. No testimonials are quoted here — read the live Google listing for what players actually say." />
          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
            {business.branches.map((b, i) => (
              <div key={b.id} className="flex items-baseline justify-between gap-4 bg-ink px-6 py-6">
                <span className="flex items-baseline gap-4"><span className="font-mono text-sm font-bold text-brass">0{i + 1}</span><span className="font-display text-xl font-semibold uppercase text-bone">{b.name}</span></span>
                <span className="flex items-center gap-1.5 font-display text-2xl font-semibold text-bone"><Star className="h-5 w-5 fill-brass text-brass" aria-hidden="true" />{b.rating} ★</span>
              </div>
            ))}
          </div>
          <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="btn-solid mt-8">Read reviews on Google <ArrowUpRight className="h-4 w-4" /></a>
          <div className="mt-16">
            <ChapterHead chapter="05 / 08" kicker="Pick your arena" title="Basavanagudi vs Shanti Nagar." copy="Same Echo standard, two dens. Compare them side by side — your pick carries straight into booking." />
            <div className="mt-10"><BranchCompare /></div>
          </div>
        </div>
      </section>

      {/* SQUAD BUILDER */}
      <section className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <ChapterHead chapter="06 / 08" kicker="Squad builder" title="Bring your squad." accent="How many are coming?" copy="Tell Echo how many are coming and get a recommended setup — then book the squad in one enquiry." />
        <div className="mt-10"><SquadBuilder /></div>
      </section>

      {/* HOW IT WORKS + FAQ */}
      <section className="border-y border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <ChapterHead chapter="07 / 08" kicker="How booking works" title="Three steps. No account." copy="An enquiry, not a confirmed booking — the café confirms availability and pricing after you send it." />
          <div className="mt-10"><HowItWorks /></div>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-brass">Good to know</p>
              <h3 className="display mt-4 text-3xl font-semibold text-bone">Questions, answered straight.</h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">Every answer below comes only from verified facts — hours, branches, WhatsApp booking, and the fact that no prices are published.</p>
            </div>
            <div className="lg:col-span-8"><Faq /></div>
          </div>
        </div>
      </section>

      {/* GAME REQUEST */}
      <section className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ChapterHead chapter="08 / 08" kicker="Game library" title="Request a title." copy="Pick a genre, name the title, choose your branch — your request opens as a WhatsApp message to the branch. Nothing is sent until you press send." />
            <div className="mt-6 flex flex-wrap gap-2">
              {business.gameRequestGenres.slice(0, 6).map((g) => (
                <span key={g} className="border border-lineStrong px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-bone">{g}</span>
              ))}
            </div>
            <Link href="/games" className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-bone underline underline-offset-4">Open the game request page <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="lg:col-span-7">
            <Reveal><GameRequestForm /></Reveal>
          </div>
        </div>
      </section>

      {/* LOCATIONS PREVIEW */}
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <ChapterHead chapter="Locations" kicker="Location & directions" title="Find your arena." copy="Two branches in Bengaluru. Basavanagudi is the first branch — on National High School Road, near National High School." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {business.branches.map((b, i) => (
              <article key={b.id} className="border border-line bg-ink p-6 sm:p-8">
                <p className="flex items-baseline justify-between">
                  <span className="font-mono text-xs font-bold text-brass">0{i + 1} — {b.label} · {b.status}</span>
                  <span className="font-display text-xl font-semibold text-bone">{b.rating} ★</span>
                </p>
                <h3 className="display mt-4 text-3xl font-semibold text-bone">{b.shortAddress}</h3>
                <p className="mt-3 flex gap-2 text-sm leading-relaxed text-ash"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />{b.address}</p>
                <p className="mt-3 text-sm text-ash">{b.metro}</p>
                <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">Hours: {b.hours} (as listed — confirm)</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-solid !px-4 !py-2.5 !text-[0.68rem]">Directions</a>
                  <a href={b.phoneHref} className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><Phone className="h-3.5 w-3.5" /> Call</a>
                  <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                  <Link href={`/locations/${b.id}`} className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]">View branch <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
