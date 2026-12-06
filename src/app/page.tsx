"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone, Star, Users, Gamepad2, Monitor, Trophy, CircleDot } from "lucide-react";
import { business, experiences } from "@/config/business";
import { Reveal, SectionHeading, TrustStrip, FinalCta } from "@/components/Shared";
import HardwareShowcase from "@/components/HardwareShowcase";

const selectorImages: Record<string, { img: string; alt: string }> = {
  pc: { img: "/images/real/echo-hall.webp", alt: "Real venue photograph: Echo's dark-blue PC hall with rows of stations" },
  ps5: { img: "/images/sup-ps5-controller.webp", alt: "Black PlayStation 5 controller with lavender rim light — generated product photograph" },
  casual: { img: "/images/real/players-arena.webp", alt: "Real venue photograph: two players gaming on PCs in a bright arena" },
  competitive: { img: "/images/sup-squad.webp", alt: "A squad of players celebrating a win together — generated photograph" },
  group: { img: "/images/real/clan-chairs.webp", alt: "Real venue photograph: a row of red and black gaming chairs with PCs" },
};

const selectorIcons: Record<string, React.ReactNode> = {
  pc: <Monitor className="h-4 w-4" />,
  ps5: <Gamepad2 className="h-4 w-4" />,
  casual: <CircleDot className="h-4 w-4" />,
  competitive: <Trophy className="h-4 w-4" />,
  group: <Users className="h-4 w-4" />,
};

export default function HomePage() {
  const [intro, setIntro] = useState(false);
  const [sel, setSel] = useState("pc");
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

  const selExp = experiences.find((e) => e.id === sel) ?? experiences[0];
  const selImg = selectorImages[sel];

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

      {/* HERO — cinematic arena, layered with the echo headline */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navyDeep pt-28">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/images/sup-arena-crowd.webp" alt="" fill priority className="hero-img-in object-cover object-center opacity-90" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-navyDeep via-navyDeep/55 to-navyDeep/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-navyDeep/80 via-transparent to-transparent" />
        </div>
        {/* Diagonal violet panel + frequency lines */}
        <div className="pointer-events-none absolute -right-24 top-24 hidden h-[130%] w-[46%] rotate-[18deg] bg-signature/90 md:block" aria-hidden="true" />
        <div className="speed-lines pointer-events-none absolute right-0 top-1/3 hidden h-16 w-2/3 opacity-40 md:block" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <p className="eyebrow fade-up text-warmwhite/80">Bengaluru / Gaming &amp; Esports</p>
          <h1 className="hero-display mt-4 max-w-5xl text-[clamp(3.4rem,10vw,8.5rem)] font-semibold text-warmwhite">
            <span className="mask-line"><span>Find your</span></span>
            <span className="mask-line relative">
              <span aria-hidden="true" className="echo-outline absolute inset-x-0 top-0 translate-x-3 select-none">Frequency.</span>
              <span className="relative text-clay">Frequency.</span>
            </span>
          </h1>
          <p className="fade-up fade-up-d1 mt-5 max-w-xl text-lg leading-relaxed text-warmwhite/80">
            Your game. Your squad. Your arena. Echo Esports Gaming Cafe — PC gaming, PlayStation 5 and group play across Basavanagudi and Shanti Nagar.
          </p>
          <div className="fade-up fade-up-d2 mt-8 flex flex-wrap gap-3">
            <Link href="/booking" className="btn-corner group inline-flex items-center gap-2 bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-crimson">
              Book Your Session <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/experiences" className="btn-corner-light inline-flex items-center gap-2 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">
              Explore Experiences
            </Link>
          </div>
          <div className="fade-up fade-up-d3 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-warmwhite/75">
            <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-clay text-clay" /> Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-clay" /> Basavanagudi · Shanti Nagar</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-clay" /> {business.hoursListed}*</span>
          </div>
          <p className="fade-up fade-up-d3 mt-2 text-xs text-warmwhite/50">* {business.hoursNote}. Hero image is a generated arena illustration — real venue photographs are below.</p>
        </div>
        <div className="relative hidden justify-center pb-6 lg:flex" aria-hidden="true">
          <div className="scroll-hint flex flex-col items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-warmwhite/50">Scroll <span>↓</span></div>
        </div>
      </section>

      <TrustStrip />

      {/* BRANCH SELECTOR */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading light eyebrow="Choose your branch" title="Two dens. One frequency." copy="Pick your branch — it carries through your whole booking. Both dens run the same Echo standard: PC gaming, PlayStation 5, casual, competitive and group play." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {business.branches.map((b, i) => (
              <Reveal key={b.id} delay={i * 100}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-warmwhite/15 bg-graphite">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={i === 0 ? "/images/real/echo-hall.webp" : "/images/real/players-arena.webp"} alt={i === 0 ? "Real venue photograph: Echo's dark-blue PC hall with rows of stations" : "Real venue photograph: two players gaming on PCs in a bright arena"} fill className="object-cover object-top transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
                    <span className="absolute left-4 top-4 rounded-sm bg-signature px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">0{i + 1} / 02</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-clay">{b.label}</p>
                    <h3 className="display mt-2 text-4xl font-semibold text-warmwhite">{b.name}</h3>
                    <p className="mt-2 flex gap-2 text-sm leading-relaxed text-warmwhite/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />{b.address}</p>
                    <p className="mt-3 text-sm text-warmwhite/70">{b.rating} ★ on Google (as listed) · {b.hours} (as listed — confirm)</p>
                    <p className="mt-1 text-sm text-warmwhite/70">PC gaming · PS5 · Casual · Competitive · Group</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Link href={`/locations/${b.id}`} className="inline-flex items-center gap-2 rounded-sm bg-warmwhite px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">View Branch <ArrowRight className="h-3.5 w-3.5" /></Link>
                      <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-signature px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-crimson">Book This Branch</Link>
                      <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-warmwhite/10">Directions</a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-warmwhite/50">Photographs are real venue photographs supplied by the owner. Branch shown is indicative — the café confirms which branch a photo was taken in.</p>
        </div>
      </section>

      {/* THE DEN */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="The Echo experience" title={<>More than<br />a gaming café.</>} copy="A gaming and esports café in Bengaluru — midnight-navy halls, lavender light, and rooms built for the way you play: casual sessions, ranked grinds, squad nights and group bookings." />
            <ul className="mt-8 space-y-4">
              {[
                ["Real arena, real vibe", "Dark-blue halls, rows of stations and the merch wall in the photos are the venue you walk into."],
                ["Squad-first rooms", "Stations side by side, so your friends play together — not in separate corners."],
                ["Casual to competitive", "Drop in for a casual game or grind ranked — the rooms host both, and tournaments are announced only when the café confirms them."],
                ["Ask for your game", "No catalogue is claimed here. Tell the branch the title you want and they confirm it for your session."],
              ].map(([t, d]) => (
                <Reveal key={t}>
                  <li className="flex gap-4 border-l-2 border-olive pl-4">
                    <div><p className="font-display text-xl font-semibold uppercase text-navy">{t}</p><p className="mt-1 text-sm leading-relaxed text-navy/65">{d}</p></div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-sm border border-navy/15">
                <Image src="/images/real/echo-hall.webp" alt="Real venue photograph: Echo's dark-blue PC hall with rows of stations and a game poster on the wall" width={1024} height={830} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 58vw" />
              </div>
              <p className="mt-2 text-xs text-navy/50">Real venue photograph — supplied by the owner.</p>
            </Reveal>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Reveal delay={100}>
                <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/real/pc-stations-blue.webp" alt="Real venue photograph: a row of PC gaming stations with blue and red lighting and headsets on stands" width={640} height={960} className="aspect-[4/3] w-full object-cover" sizes="50vw" /></div>
                <p className="mt-2 text-xs text-navy/50">Real venue photograph — supplied by the owner.</p>
              </Reveal>
              <Reveal delay={200}>
                <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/real/merch-wall.webp" alt="Real venue photograph: the red merch wall with Echo tees, figurines and drinks on the counter" width={1200} height={800} className="aspect-[4/3] w-full object-cover" sizes="50vw" /></div>
                <p className="mt-2 text-xs text-navy/50">Real venue photograph — supplied by the owner.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SELECTOR */}
      <section className="bg-sage/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Choose your experience" title="Find your frequency." copy="Five ways in — pick one and book. Every experience has its own page and its own booking path." />
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-navy/15 bg-navy">
                <Image key={selImg.img} src={selImg.img} alt={selImg.alt} fill className="object-cover fade-up" sizes="(max-width: 1024px) 100vw, 58vw" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Experiences">
                {experiences.map((e) => (
                  <button key={e.id} type="button" role="tab" aria-selected={sel === e.id} onClick={() => setSel(e.id)} className={`flex items-center gap-2 rounded-sm border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${sel === e.id ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>
                    {selectorIcons[e.id]}{e.name}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <h3 className="display text-4xl font-semibold text-navy">{selExp.name}</h3>
                <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-olive">{selExp.tagline}</p>
                <p className="mt-3 leading-relaxed text-navy/70">{selExp.description}</p>
                <p className="mt-3 text-sm text-navy/60">{selExp.players}{selExp.note ? ` · ${selExp.note}` : ""}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book {selExp.name} <ArrowRight className="h-4 w-4" /></Link>
                  <Link href={selExp.href} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">Explore {selExp.name}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HARDWARE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Signature hardware" title="Performance meets play." copy="Every station, piece by piece. Hardware specifications are not published by the café — enquire to confirm the setup at your branch. No frame-rate benchmarks are claimed." />
        <div className="mt-10"><HardwareShowcase /></div>
      </section>

      {/* PS5 */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading light eyebrow="PlayStation 5" title="Your game. Your space." copy="Console gaming on PlayStation 5 — big-screen sessions with your squad. Lounge details and game availability are confirmed by the café for your session." />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/console-gaming" className="inline-flex items-center gap-2 rounded-sm bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-crimson">Explore PlayStation 5 <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">Book a Session</Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Reveal>
                <div className="overflow-hidden rounded-sm border border-warmwhite/15"><Image src="/images/sup-ps5-controller.webp" alt="Black PlayStation 5 controller with lavender rim light — generated product photograph" width={1920} height={1280} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
                <p className="mt-2 text-xs text-warmwhite/50">Product photograph — generated for this site, not a venue photograph.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* GAMES ENQUIRY TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Game library" title="What do you want to play?" copy="No catalogue is claimed here — the café confirms which titles are available for your session. Tell us the game and the branch, and we'll confirm it." />
            <div className="mt-6 flex flex-wrap gap-2">
              {business.gameRequestGenres.slice(0, 6).map((g) => (
                <span key={g} className="rounded-full border border-navy/25 bg-warmwhite px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-navy">{g}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/games" className="inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Ask About a Game <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-sm border border-navy/15"><Image src="/images/sup-pc-tower.webp" alt="Gaming PC tower with glowing lavender internals — generated product photograph" width={1920} height={1280} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
              <p className="mt-2 text-xs text-navy/50">Product photograph — generated for this site, not a venue photograph.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-sage/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing" title="Your session. Your way." copy="No rates are published on the café's official website, so no prices are shown here. Enquire for current rates — the café confirms pricing per branch and per session. No fake discounts, no false urgency." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { t: "PC Gaming", d: "PC gaming sessions. Enquire for current hourly rates at your branch." },
              { t: "PlayStation 5", d: "Console sessions for your squad. Enquire for current session rates." },
              { t: "Group & Squad", d: "Group sessions with friends side by side. Enquire for current rates and setup." },
            ].map((c) => (
              <Reveal key={c.t}>
                <article className="relative h-full overflow-hidden rounded-md border-2 border-dashed border-navy/35 bg-warmwhite p-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Admit one · Echo</p>
                  <h3 className="display mt-3 text-3xl font-semibold text-navy">{c.t}</h3>
                  <p className="mt-3"><span className="font-display text-4xl font-semibold text-navy">Enquire</span> <span className="font-mono text-xs uppercase tracking-wider text-navy/60">for current rates</span></p>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{c.d}</p>
                  <Link href="/pricing" className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">See pricing <ArrowRight className="h-4 w-4" /></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY / EVENTS + INSTAGRAM */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Community & events" title="What's on." copy="Genuine announcements only. No events have been confirmed yet — when the café announces one, it will appear here and on Instagram." />
            <div className="mt-8 rounded-sm border border-dashed border-navy/30 bg-cream p-6">
              <p className="font-display text-2xl font-semibold uppercase text-navy">No events announced yet</p>
              <p className="mt-2 text-sm leading-relaxed text-navy/65">No tournaments, prize pools or dates are listed here, because none have been confirmed. Follow the café on Instagram for the first announcement — or book a group session with your squad.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4"><Instagram className="h-4 w-4" /> Follow {business.instagramHandle}</a>
                <Link href="/squad-booking" className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Squad booking <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Instagram" title="Off the screen. On the feed." copy="The café's real Instagram. No invented posts or follower counts — the live profile is the gallery." />
            <div className="mt-8 grid grid-cols-3 gap-3">
              {["/images/real/echo-hall.webp", "/images/real/pc-stations-blue.webp", "/images/real/merch-wall.webp"].map((src, i) => (
                <a key={src} href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-sm border border-navy/15" aria-label={`Open Echo Esports Gaming Cafe on Instagram (image ${i + 1})`}>
                  <Image src={src} alt="Real venue photograph from Echo Esports Gaming Cafe — see the real posts on Instagram" width={800} height={800} className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                  <span className="absolute inset-0 grid place-items-center bg-navy/0 opacity-0 transition-all group-hover:bg-navy/40 group-hover:opacity-100"><Instagram className="h-6 w-6 text-warmwhite" /></span>
                </a>
              ))}
            </div>
            <p className="mt-2 text-xs text-navy/50">Real venue photographs — the café&apos;s real posts live on Instagram.</p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> Follow on Instagram</a>
          </div>
        </div>
      </section>

      {/* RATINGS — Google listing only, no invented testimonials */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Reveal>
              <p className="eyebrow text-olive">What players say</p>
              <p className="mt-4 flex flex-wrap items-center justify-center gap-2 font-display text-4xl font-semibold text-navy sm:text-5xl">
                <Star className="h-8 w-8 fill-clay text-clay" /> {business.ratings.basavanagudi} ★ Basavanagudi · {business.ratings.shantiNagar} ★ Shanti Nagar
              </p>
              <p className="mx-auto mt-3 max-w-xl text-sm text-navy/60">Ratings as listed on Google. Review counts vary by source, so no count is shown. No testimonials are quoted here — read the live Google listing for what players actually say.</p>
            </Reveal>
          </div>
          <div className="mt-8 text-center">
            <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Read reviews on Google <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Location & directions" title="Find your arena." copy="Two branches in Bengaluru. Basavanagudi is the first branch — on National High School Road, near National High School." />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {business.branches.map((b) => (
            <Reveal key={b.id}>
              <article className="flex h-full flex-col rounded-sm border border-navy/15 bg-warmwhite p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label} · {b.status} · {b.rating} ★</p>
                <h3 className="display mt-2 text-3xl font-semibold text-navy">{b.shortAddress}</h3>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-navy/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />{b.address}</p>
                <p className="mt-3 text-xs text-navy/55">Hours: {b.hours} (as listed — confirm) · Source: {b.source}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Get Directions</a>
                  <a href={b.phoneHref} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><Phone className="h-3.5 w-3.5" /> Call</a>
                  <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                  <Link href={`/locations/${b.id}`} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream">View Branch <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 overflow-hidden rounded-sm border border-navy/15">
          <iframe title="Map — Echo Esports Gaming Cafe, Basavanagudi, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[320px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
