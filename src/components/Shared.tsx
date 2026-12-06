"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { business } from "@/config/business";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className} transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: ReactNode; copy?: string; light?: boolean }) {
  return (
    <Reveal>
      <p className={`eyebrow ${light ? "text-clay" : "text-olive"}`}>{eyebrow}</p>
      <h2 className={`display mt-3 text-[clamp(2.4rem,6vw,4.5rem)] font-semibold ${light ? "text-warmwhite" : "text-navy"}`}>{title}</h2>
      {copy && <p className={`mt-4 max-w-xl text-base leading-relaxed ${light ? "text-warmwhite/75" : "text-navy/70"}`}>{copy}</p>}
    </Reveal>
  );
}

// Brand strip — verified numbers only. Ratings are as listed on Google;
// review counts are NOT shown (sources disagree). No live player counts.
export function TrustStrip() {
  return (
    <section aria-label="Echo at a glance" className="border-y border-navy/15 bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-navy/10 lg:grid-cols-4">
        {[
          { k: "Branches", v: "02", s: "Basavanagudi · Shanti Nagar" },
          { k: "Basavanagudi rating", v: `${business.ratings.basavanagudi} ★`, s: "on Google — as listed" },
          { k: "Shanti Nagar rating", v: `${business.ratings.shantiNagar} ★`, s: "on Google — as listed" },
          { k: "Play style", v: "PC · PS5 · Squad", s: "casual, competitive & group" },
        ].map((c) => (
          <div key={c.k} className="px-4 py-6 text-center sm:px-6">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-olive">{c.k}</p>
            <p className="mt-1.5 font-display text-2xl font-semibold uppercase text-navy sm:text-3xl">{c.v}</p>
            <p className="mt-1 text-xs text-navy/60">{c.s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-center sm:py-24">
      <div className="hex-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <p className="eyebrow text-clay">Bengaluru / Gaming &amp; Esports</p>
          <h2 className="display mt-4 text-[clamp(3rem,9vw,7rem)] font-semibold text-warmwhite">Ready to tune in?</h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-warmwhite/75">Choose your branch. Find your frequency. Get in the game.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-crimson">Book Your Session <span aria-hidden="true">→</span></Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">Contact the Café</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
