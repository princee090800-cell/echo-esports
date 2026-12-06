"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, Phone, Star, MessageCircle } from "lucide-react";
import { business, experiences } from "@/config/business";
import { Reveal, SectionHeading, TrustStrip, FinalCta } from "@/components/Shared";
import { FrequencyWave, Marquee, FrequencyMatcher, BranchCompare, SquadBuilder, HowItWorks, Faq, GameRequestForm, EditorialPlate } from "@/components/Features";
import HardwareShowcase from "@/components/HardwareShowcase";

export default function HomePage() {
  const [intro, setIntro] = useState(false);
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

  return (
    <>
      {intro && (
        <div className="press-start fixed inset-0 z-[95] flex flex-col items-center justify-center bg-navyDeep" aria-hidden="true">
          <div className="wave-bg absolute inset-0 opacity-70" />
          <div className="relative flex flex-col items-center">
            <span className="flex h-16 items-end gap-1.5" aria-hidden="true">
              {[18, 34, 52, 26, 40].map((h, i) => (
                <span key={i} className="freq-bar w-2 rounded-full bg-clay" style={{ height: h, animationDelay: `${i * 0.1}s` }} />
              ))}
            </span>
            <p className="mt-5 font-display text-5xl font-semibold uppercase tracking-wide text-warmwhite">Echo</p>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.4em] text-warmwhite/70">Esports · Bengaluru</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.35em] text-warmwhite">Find your frequency<span className="blink">_</span></p>
          </div>
        </div>
      )}

      {/* HERO — pearl field, interactive frequency wave, stacked outline echoes,
          real photo as a FRAMED editorial plate. No full-bleed image, no diagonal panel. */}
      <section className="relative overflow-hidden bg-cream pb-14 pt-28 lg:pt-36">
        <FrequencyWave className="pointer-events-auto absolute inset-x-0 top-16 h-64 w-full opacity-90" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <p className="eyebrow text-olive">Bengaluru / Gaming &amp; Esports — 01</p>
            <h1 className="hero-display mt-5 text-[clamp(3rem,8.5vw,6.8rem)] font-semibold text-navy">
              Find your<br />
              <span className="text-olive">Frequency.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/70">
              Your game. Your squad. Your arena. Echo Esports Gaming Cafe — PC gaming, PlayStation 5 and group play across Basavanagudi and Shanti Nagar.
            </p>
            <p className="mt-3 max-w-xl text-sm text-navy/55">Move your cursor across the wave above — it answers. The wave is drawn live in your browser; nothing is recorded.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-pill group inline-flex items-center gap-2 bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-olive">
                Book your session <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/experiences" className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">
                Explore experiences
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-navy/70">
              <div className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-clay text-clay" aria-hidden="true" /><dt className="sr-only">Ratings</dt><dd>Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google</dd></div>
              <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-olive" aria-hidden="true" /><dd>Basavanagudi · Shanti Nagar</dd></div>
              <div className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-olive" aria-hidden="true" /><dd>{business.hoursListed}* — *{business.hoursNote}</dd></div>
            </dl>
          </div>
          {/* Stacked outline echoes — the outline word repeated down the rail at decreasing opacity */}
          <div className="relative hidden select-none flex-col items-end justify-start overflow-hidden lg:col-span-4 lg:flex" aria-hidden="true">
            {["ECHO", "ECHO", "ECHO", "ECHO"].map((w, i) => (
              <span key={i} className={`hero-display echo-outline-faint block text-[5.2rem] font-semibold leading-[0.95]`} style={{ opacity: 1 - i * 0.22 }}>{w}</span>
            ))}
            <span className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-navy/45">Echo — echo — echo — echo</span>
          </div>
        </div>
        <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:col-start-3">
              <EditorialPlate src="/images/real/echo-hall.webp" alt="Real venue photograph: Echo's dark-blue PC hall with rows of stations and a game poster on the wall" caption="The Echo hall" meta="Real venue photograph — supplied by the owner · 01 / 07" />
            </div>
            <div className="flex flex-col justify-end lg:col-span-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">The den, in one frame</p>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">Midnight-navy halls, lavender light, rows of stations. The photograph is the venue you walk into — not a render, not a stock shot.</p>
              <Link href="/gallery" className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">See the gallery <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <TrustStrip />

      {/* 01 — FREQUENCY MATCHER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading index="01 / 07" eyebrow="Find your frequency" title="Three picks. Your match." copy="Answer three quick questions and Echo suggests the experience and branch that fit the way you play." />
        <div className="mt-10"><FrequencyMatcher /></div>
      </section>

      {/* 02 — BRANCH COMPARISON */}
      <section className="border-y border-navy/15 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading index="02 / 07" eyebrow="Pick your arena" title="Basavanagudi vs Shanti Nagar." copy="Same Echo standard, two dens. Compare them side by side — your pick carries straight into booking." />
          <div className="mt-10"><BranchCompare /></div>
        </div>
      </section>

      {/* 03 — THE DEN (editorial, offset columns) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:pt-16">
            <SectionHeading index="03 / 07" eyebrow="The Echo experience" title="More than a gaming café." copy="A gaming and esports café in Bengaluru — midnight-navy halls, lavender light, and rooms built for the way you play: casual sessions, ranked grinds, squad nights and group bookings." />
            <ul className="mt-8 space-y-0 border-t border-navy/15">
              {[
                ["Real arena, real vibe", "Dark-blue halls, rows of stations and the merch wall in the photos are the venue you walk into."],
                ["Squad-first rooms", "Stations side by side, so your friends play together — not in separate corners."],
                ["Casual to competitive", "Drop in for a casual game or grind ranked — the rooms host both, and tournaments are announced only when the café confirms them."],
                ["Ask for your game", "No catalogue is claimed here. Tell the branch the title you want and they confirm it for your session."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 border-b border-navy/10 py-4">
                  <span className="font-mono text-xs font-bold text-olive">0{i + 1}</span>
                  <div><p className="font-display text-lg font-semibold uppercase text-navy">{t}</p><p className="mt-1 text-sm leading-relaxed text-navy/65">{d}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8 lg:col-span-4 lg:pt-32">
            <Reveal><EditorialPlate src="/images/real/pc-stations-blue.webp" alt="Real venue photograph: a row of PC gaming stations with blue and red lighting and headsets on stands" caption="PC stations" meta="Real venue photograph — supplied by the owner" /></Reveal>
          </div>
          <div className="space-y-8 lg:col-span-4">
            <Reveal delay={120}><EditorialPlate src="/images/real/merch-wall.webp" alt="Real venue photograph: the red merch wall with Echo tees, figurines and drinks on the counter" caption="Merch & refreshments" meta="Real venue photograph — supplied by the owner" /></Reveal>
            <Reveal delay={200}>
              <p className="border-l-2 border-olive pl-4 text-sm leading-relaxed text-navy/65">Photographs are real venue photographs supplied by the owner. A photo is never assigned to a specific branch — the café confirms which branch a photo was taken in.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — EXPERIENCES AS NUMBERED LIST-ROWS */}
      <section className="border-y border-navy/15 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading index="04 / 07" eyebrow="Choose your experience" title="Five ways in." copy="Pick a row and book. Every experience has its own page and its own booking path." />
          <div className="mt-10 border-t border-navy/15">
            {experiences.map((e, i) => (
              <Link key={e.id} href={e.href} className="group grid gap-2 border-b border-navy/10 py-5 transition-colors hover:bg-cream sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-sm font-bold text-olive sm:col-span-1">0{i + 1}</span>
                <span className="display text-2xl font-semibold text-navy group-hover:text-olive sm:col-span-4 sm:text-3xl">{e.name}</span>
                <span className="text-sm leading-relaxed text-navy/65 sm:col-span-4">{e.tagline} {e.description.split(".")[0]}.</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/55 sm:col-span-2">{e.players}</span>
                <span className="hidden font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy group-hover:translate-x-1 sm:col-span-1 sm:block sm:text-right">→</span>
              </Link>
            ))}
          </div>
          <div className="mt-8"><HardwareShowcase /></div>
        </div>
      </section>

      {/* 05 — PRICING AS ENQUIRY RATE-REQUEST ROWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading index="05 / 07" eyebrow="Pricing" title="Your session. Your way." copy="No rates are published on the café's official website, so no prices are shown here. Enquire for current rates — the café confirms pricing per branch and per session. No fake discounts, no false urgency." />
        <div className="mt-10 border-t border-navy/15">
          {[
            { t: "PC Gaming", d: "PC gaming sessions. Enquire for current hourly rates at your branch.", href: "/pc-gaming" },
            { t: "PlayStation 5", d: "Console sessions for your squad. Enquire for current session rates.", href: "/console-gaming" },
            { t: "Group & Squad", d: "Group sessions with friends side by side. Enquire for current rates and setup.", href: "/squad-booking" },
          ].map((c, i) => (
            <div key={c.t} className="grid gap-2 border-b border-navy/10 py-5 sm:grid-cols-12 sm:items-baseline">
              <span className="font-mono text-sm font-bold text-olive sm:col-span-1">0{i + 1}</span>
              <span className="display text-2xl font-semibold text-navy sm:col-span-3">{c.t}</span>
              <span className="text-sm leading-relaxed text-navy/65 sm:col-span-4">{c.d}</span>
              <span className="font-display text-2xl font-semibold uppercase text-navy sm:col-span-2">Enquire</span>
              <span className="sm:col-span-2 sm:text-right"><Link href="/pricing" className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Request rates →</Link></span>
            </div>
          ))}
        </div>
      </section>

      {/* 06 — SQUAD BUILDER */}
      <section className="border-y border-navy/15 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading index="06 / 07" eyebrow="Squad builder" title="Bring your squad." copy="Tell Echo how many are coming and get a recommended setup — then book the squad in one enquiry." />
          <div className="mt-10"><SquadBuilder /></div>
        </div>
      </section>

      {/* 07 — HOW IT WORKS + FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading index="07 / 07" eyebrow="How booking works" title="Three steps. No account." copy="An enquiry, not a confirmed booking — the café confirms availability and pricing after you send it." />
        <div className="mt-10"><HowItWorks /></div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-olive">Good to know</p>
            <h3 className="display mt-4 text-3xl font-semibold text-navy">Questions, answered straight.</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">Every answer below comes only from verified facts — hours, branches, WhatsApp booking, and the fact that no prices are published.</p>
          </div>
          <div className="lg:col-span-8"><Faq /></div>
        </div>
      </section>

      {/* GAMES — request a title */}
      <section className="border-y border-navy/15 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Game library" title="What do you want to play?" copy="No catalogue is claimed here — the café confirms which titles are available for your session. Tell us the game and the branch, and we'll confirm it." />
              <div className="mt-6 flex flex-wrap gap-2">
                {business.gameRequestGenres.slice(0, 6).map((g) => (
                  <span key={g} className="btn-pill border border-navy/25 bg-cream px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-navy">{g}</span>
                ))}
              </div>
              <Link href="/games" className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Open the game request page <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="lg:col-span-7">
              <Reveal><GameRequestForm /></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY — horizontal scroll strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Gallery" title="Off the screen." copy="Real venue photographs first, generated supplementals labelled as generated. Scroll sideways." />
          <Link href="/gallery" className="mb-1 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Full gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="hstrip mt-10 flex snap-x gap-5 overflow-x-auto pb-2">
          {[
            { src: "/images/real/echo-hall.webp", alt: "Real venue photograph: Echo's dark-blue PC hall", cap: "The Echo hall", real: true },
            { src: "/images/real/players-arena.webp", alt: "Real venue photograph: two players gaming on PCs in a bright arena", cap: "Squad session", real: true },
            { src: "/images/real/clan-chairs.webp", alt: "Real venue photograph: a row of red and black gaming chairs with PCs", cap: "Clan chairs", real: true },
            { src: "/images/sup-squad.webp", alt: "A squad of players celebrating a win together — generated photograph", cap: "Squad win", real: false },
            { src: "/images/real/merch-wall.webp", alt: "Real venue photograph: the red merch wall", cap: "Merch & refreshments", real: true },
          ].map((g) => (
            <figure key={g.src} className="w-[78vw] shrink-0 snap-start sm:w-[380px]">
              <Image src={g.src} alt={g.alt} width={800} height={600} className="aspect-[4/3] w-full object-cover" sizes="380px" />
              <figcaption className="mt-2 flex items-baseline justify-between gap-2 border-t border-navy/15 pt-2">
                <span className="font-display text-base font-semibold uppercase text-navy">{g.cap}</span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-navy/50">{g.real ? "Real venue photo" : "Generated"}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* COMMUNITY / EVENTS — honest index rows, no empty-state box */}
      <section className="border-y border-navy/15 bg-warmwhite">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading eyebrow="Community & events" title="What's on." copy="Genuine announcements only. No events have been confirmed yet — when the café announces one, it will appear here and on Instagram." />
              <div className="mt-8 border-t border-navy/15">
                <div className="flex items-baseline gap-4 border-b border-navy/10 py-4">
                  <span className="font-mono text-sm font-bold text-olive">00</span>
                  <div><p className="font-display text-xl font-semibold uppercase text-navy">No events announced yet</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy/65">No tournaments, prize pools or dates are listed here, because none have been confirmed. Follow the café on Instagram for the first announcement — or book a group session with your squad.</p></div>
                </div>
                <div className="flex flex-wrap gap-4 py-4">
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4"><Instagram className="h-4 w-4" /> Follow {business.instagramHandle}</a>
                  <Link href="/squad-booking" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Squad booking <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading eyebrow="Ratings — Google only" title="What players say." copy="Ratings as listed on Google. Review counts vary by source, so no count is shown. No testimonials are quoted here — read the live Google listing for what players actually say." />
              <div className="mt-8 border-t border-navy/15">
                {business.branches.map((b, i) => (
                  <div key={b.id} className="flex items-baseline justify-between gap-4 border-b border-navy/10 py-4">
                    <span className="flex items-baseline gap-4"><span className="font-mono text-sm font-bold text-olive">0{i + 1}</span><span className="font-display text-xl font-semibold uppercase text-navy">{b.name}</span></span>
                    <span className="flex items-center gap-1.5 font-display text-2xl font-semibold text-navy"><Star className="h-5 w-5 fill-clay text-clay" aria-hidden="true" />{b.rating} ★</span>
                  </div>
                ))}
              </div>
              <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="btn-pill mt-6 inline-flex items-center gap-2 bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Read reviews on Google <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS — index rows (map lives on the Locations page) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading eyebrow="Location & directions" title="Find your arena." copy="Two branches in Bengaluru. Basavanagudi is the first branch — on National High School Road, near National High School." />
        <div className="mt-10 border-t border-navy/15">
          {business.branches.map((b, i) => (
            <div key={b.id} className="grid gap-3 border-b border-navy/10 py-6 lg:grid-cols-12 lg:items-baseline">
              <span className="font-mono text-sm font-bold text-olive lg:col-span-1">0{i + 1}</span>
              <div className="lg:col-span-4">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label} · {b.status} · {b.rating} ★</p>
                <h3 className="display mt-1 text-2xl font-semibold text-navy">{b.shortAddress}</h3>
              </div>
              <p className="flex gap-2 text-sm leading-relaxed text-navy/70 lg:col-span-4"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />{b.address}</p>
              <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Directions</a>
                <a href={b.phoneHref} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite"><Phone className="h-3.5 w-3.5" /> Call</a>
                <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                <Link href={`/locations/${b.id}`} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite">View branch <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
              <p className="text-xs text-navy/55 lg:col-span-12 lg:pl-[8.333%]">Hours: {b.hours} (as listed — confirm) · Source: {b.source}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
