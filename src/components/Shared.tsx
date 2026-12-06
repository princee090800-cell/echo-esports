"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";

/* Horizontal slide reveal — the redesign's motion language.
   Slides in from the side instead of rising (no more fade-up). */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className} transition-all duration-700 ease-out ${visible ? "translate-x-0 opacity-100" : "translate-x-7 opacity-0"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* Editorial section heading: index number + mono label on a rule,
   smaller display type with more air — not the old eyebrow + huge heading. */
export function SectionHeading({ eyebrow, title, copy, light = false, index }: { eyebrow: string; title: ReactNode; copy?: string; light?: boolean; index?: string }) {
  return (
    <Reveal>
      <div className={`flex items-baseline justify-between gap-4 border-t ${light ? "border-warmwhite/25" : "border-navy/20"} pt-5`}>
        <p className={`eyebrow ${light ? "text-clay" : "text-olive"}`}>{eyebrow}</p>
        {index && <p className={`font-mono text-sm font-bold ${light ? "text-warmwhite/60" : "text-navy/40"}`}>{index}</p>}
      </div>
      <h2 className={`display mt-5 max-w-2xl text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold ${light ? "text-warmwhite" : "text-navy"}`}>{title}</h2>
      {copy && <p className={`mt-4 max-w-xl text-base leading-relaxed ${light ? "text-warmwhite/75" : "text-navy/70"}`}>{copy}</p>}
    </Reveal>
  );
}

/* Editorial page header used by every sub-page: sticky-style left rail
   (index + mono label) beside the title — the 12-col editorial grid. */
export function PageHead({ index, label, title, copy, light = false }: { index: string; label: string; title: ReactNode; copy?: string; light?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <p className={`font-display text-6xl font-semibold leading-none ${light ? "text-warmwhite/25" : "text-navy/15"}`}>{index}</p>
        <p className={`eyebrow mt-3 ${light ? "text-clay" : "text-olive"}`}>{label}</p>
      </div>
      <div className="lg:col-span-9">
        <h1 className={`display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold ${light ? "text-warmwhite" : "text-navy"}`}>{title}</h1>
        {copy && <p className={`mt-4 max-w-xl text-lg leading-relaxed ${light ? "text-warmwhite/75" : "text-navy/70"}`}>{copy}</p>}
      </div>
    </div>
  );
}

/* At-a-glance facts as numbered list rows — replaces the old 4-cell TrustStrip band. */
export function TrustStrip() {
  const rows = [
    { k: "Branches", v: "02 — Basavanagudi · Shanti Nagar", s: "Bengaluru" },
    { k: "Basavanagudi rating", v: `${business.ratings.basavanagudi} ★ on Google`, s: "as listed — no review count shown" },
    { k: "Shanti Nagar rating", v: `${business.ratings.shantiNagar} ★ on Google`, s: "as listed — no review count shown" },
    { k: "Play style", v: "PC · PS5 · Squad", s: "casual, competitive & group" },
  ];
  return (
    <section aria-label="Echo at a glance" className="border-y border-navy/15 bg-warmwhite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl>
          {rows.map((c, i) => (
            <div key={c.k} className="flex flex-col gap-1 border-b border-navy/10 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between">
              <dt className="flex items-baseline gap-4"><span className="font-mono text-xs font-bold text-olive">0{i + 1}</span><span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-navy/55">{c.k}</span></dt>
              <dd className="pl-8 font-display text-xl font-semibold uppercase text-navy sm:pl-0 sm:text-right">{c.v} <span className="block font-body text-xs font-normal normal-case text-navy/55 sm:inline">· {c.s}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* Finale — deep violet only here, giant outline ECHO, no hex pattern,
   no "Ready to tune in?" headline. */
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-olive pb-10 pt-16 text-warmwhite sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-clay">Bengaluru / Gaming &amp; Esports</p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-semibold">Find your frequency. Then play.</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-warmwhite/75">Choose your branch. Pick your setup. Send the enquiry on WhatsApp — the café confirms the rest.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className="btn-pill inline-flex items-center justify-center gap-2 bg-warmwhite px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-cream">Book your session <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/locations" className="btn-pill inline-flex items-center justify-center gap-2 border border-warmwhite/50 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">Compare branches</Link>
          </div>
        </Reveal>
        <p aria-hidden="true" className="hero-display pointer-events-none mt-12 select-none text-center text-[clamp(4rem,17vw,13rem)] font-semibold leading-none text-warmwhite/10">ECHO</p>
        <p className="mt-2 flex items-center justify-center gap-2 text-center font-mono text-[0.65rem] uppercase tracking-[0.28em] text-warmwhite/60">
          <Star className="h-3.5 w-3.5 fill-clay text-clay" aria-hidden="true" /> Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google — as listed
        </p>
      </div>
    </section>
  );
}
