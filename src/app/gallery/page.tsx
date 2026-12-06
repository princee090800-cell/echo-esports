"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FinalCta, PageHead } from "@/components/Shared";
import { galleryItems } from "@/data/gallery";

export default function GalleryPage() {
  const real = galleryItems.filter((g) => g.real);
  const gen = galleryItems.filter((g) => !g.real);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const lbPrev = () => setLightbox((i) => (i === null ? null : (i - 1 + real.length) % real.length));
  const lbNext = () => setLightbox((i) => (i === null ? null : (i + 1) % real.length));

  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Gallery" kicker="Inside Echo Esports" title="The den, in pictures." copy="Real venue photographs first — supplied by the owner. Generated supplementals are labelled as generated, never presented as the venue. Tap any photograph to view it large." />
          {/* Asymmetrical editorial grid — offsets, no mosaic cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {real.map((g, i) => (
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
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <p className="eyebrow text-brass">Supplementals — generated</p>
          <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-bone">The gear, up close.</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ash">Generated product and atmosphere photographs for this site — not venue photographs. The Corsair setup image was supplied by the owner as setup inspiration, not as an Echo venue photograph.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gen.map((g) => (
              <figure key={g.src}>
                <span className="block overflow-hidden">
                  <Image src={g.src} alt={g.alt} width={600} height={450} className="aspect-[4/3] w-full object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </span>
                <figcaption className="mt-2 flex items-baseline justify-between gap-2 border-b border-line pb-3 pt-2">
                  <span className="font-display text-sm font-semibold uppercase text-bone">{g.caption}</span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">{g.src.includes("corsair") ? "Product photo" : "Generated"}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10 text-sm text-ash">Seen enough? <Link href="/booking" className="font-medium text-bone underline underline-offset-4">Book a session <ArrowRight className="inline h-4 w-4" /></Link></p>
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[95] flex flex-col bg-ink/97" role="dialog" aria-modal="true" aria-label="Photograph viewer">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-ash">{real[lightbox].caption} — Real venue photo · {lightbox + 1} / {real.length}</p>
            <button type="button" onClick={() => setLightbox(null)} aria-label="Close viewer" className="grid h-11 w-11 place-items-center border border-lineStrong text-bone"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-8 sm:px-16">
            <button type="button" onClick={lbPrev} aria-label="Previous photograph" className="absolute left-2 z-10 grid h-11 w-11 place-items-center border border-lineStrong bg-ink/80 text-bone sm:left-4"><ChevronLeft className="h-5 w-5" /></button>
            <Image src={real[lightbox].src} alt={real[lightbox].alt} width={1200} height={900} className="max-h-[75vh] w-auto max-w-full object-contain" sizes="90vw" />
            <button type="button" onClick={lbNext} aria-label="Next photograph" className="absolute right-2 z-10 grid h-11 w-11 place-items-center border border-lineStrong bg-ink/80 text-bone sm:right-4"><ChevronRight className="h-5 w-5" /></button>
          </div>
          <p className="pb-6 text-center text-sm text-ash">{real[lightbox].alt}</p>
        </div>
      )}
      <FinalCta />
    </>
  );
}
