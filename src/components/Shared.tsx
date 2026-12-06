"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";

/* Quiet reveal — small rise + fade. No horizontal slide (v2), no fade-up
   from deep below (v1). */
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
    <div ref={ref} className={`${className} transition-all duration-700 ease-out ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* v3 section heading — chapter number in brass, kicker, big display title,
   one serif-italic accent line, hairline above. No editorial rail (v2),
   no eyebrow + huge heading block (v1). */
export function ChapterHead({ chapter, kicker, title, accent, copy }: { chapter: string; kicker: string; title: ReactNode; accent?: string; copy?: string }) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5">
        <p className="eyebrow text-brass">{kicker}</p>
        <p className="font-mono text-sm font-bold text-ash2">{chapter}</p>
      </div>
      <h2 className="display mt-6 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] font-semibold text-bone">{title}</h2>
      {accent && <p className="serif-accent mt-3 text-2xl text-brass sm:text-3xl">{accent}</p>}
      {copy && <p className="mt-4 max-w-xl text-base leading-relaxed text-ash">{copy}</p>}
    </Reveal>
  );
}

/* v3 page header — chapter + kicker over a large title, hairline, meta line.
   No 12-col rail with giant index number (v2 PageHead). */
export function PageHead({ chapter, kicker, title, copy, meta }: { chapter: string; kicker: string; title: ReactNode; copy?: string; meta?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5">
        <p className="eyebrow text-brass">{kicker}</p>
        <p className="font-mono text-sm font-bold text-ash2">{chapter}</p>
      </div>
      <h1 className="display mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)] font-semibold text-bone">{title}</h1>
      {copy && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ash">{copy}</p>}
      {meta && <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ash2">{meta}</p>}
    </div>
  );
}

/* Cinematic figure — full-bleed image, caption bar underneath with a brass
   tick. No offset frame (v2 plate-frame), no card. */
export function CinematicImage({ src, alt, caption, meta, ratio = "aspect-[16/10]", sizes = "(max-width: 1024px) 100vw, 60vw" }: { src: string; alt: string; caption: string; meta: string; ratio?: string; sizes?: string }) {
  return (
    <figure>
      <div className="overflow-hidden">
        <Image src={src} alt={alt} width={1200} height={800} className={`${ratio} w-full object-cover transition-transform duration-700 hover:scale-[1.02]`} sizes={sizes} />
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3 pt-3">
        <span className="font-display text-base font-semibold uppercase text-bone"><span className="mr-2 inline-block h-2 w-2 bg-brass align-middle" aria-hidden="true" />{caption}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ash">{meta}</span>
      </figcaption>
    </figure>
  );
}

/* Finale — ink field, brass rule, serif pull-line, no giant outline ECHO
   (v2), no "Ready to tune in?" (v1). */
export function FinalCta() {
  return (
    <section className="border-t border-line bg-coal">
      <div className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <p className="eyebrow text-brass">Bengaluru / Gaming &amp; Esports</p>
          <h2 className="display mt-6 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-semibold text-bone">Your game. Your arena.</h2>
          <p className="serif-accent mt-4 text-2xl text-brass sm:text-3xl">Find your frequency — then play.</p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ash">Choose your branch. Pick your setup. Send the enquiry on WhatsApp — the café confirms the rest.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className="btn-solid">Book your session <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/locations" className="btn-ghost">Compare branches</Link>
          </div>
        </Reveal>
        <p className="mt-14 flex items-center gap-2 border-t border-line pt-6 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-ash">
          <Star className="h-3.5 w-3.5 fill-brass text-brass" aria-hidden="true" /> Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google — as listed
        </p>
      </div>
    </section>
  );
}
