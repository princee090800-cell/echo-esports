import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCta, PageHead } from "@/components/Shared";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = { title: "Gallery — Echo Esports Gaming Cafe", description: "Gallery of Echo Esports Gaming Cafe, Bengaluru: real venue photographs supplied by the owner, plus generated supplementals labelled as generated." };

export default function GalleryPage() {
  const real = galleryItems.filter((g) => g.real);
  const gen = galleryItems.filter((g) => !g.real);
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="G" label="Gallery" title="The den, in pictures." copy="Real venue photographs first — supplied by the owner. Generated supplementals are labelled as generated, never presented as the venue." />
          {/* Asymmetric mosaic: first plate wide, rest offset */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {real.map((g, i) => (
              <figure key={g.src} className={i === 0 ? "sm:col-span-2 lg:col-span-7" : i % 3 === 0 ? "lg:col-span-5 lg:mt-10" : "lg:col-span-4"}>
                <Image src={g.src} alt={g.alt} width={1000} height={750} className="aspect-[4/3] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <figcaption className="mt-2 flex items-baseline justify-between gap-2 border-t border-navy/15 pt-2">
                  <span className="font-display text-base font-semibold uppercase text-navy"><span className="mr-2 font-mono text-xs font-bold text-olive">{String(i + 1).padStart(2, "0")}</span>{g.caption}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-navy/50">Real venue photo</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-olive">Supplementals — generated</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">The gear, up close.</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-navy/70">Generated product and atmosphere photographs for this site — not venue photographs. The Corsair setup image was supplied by the owner as setup inspiration, not as an Echo venue photograph.</p>
        <div className="hstrip mt-8 flex snap-x gap-5 overflow-x-auto pb-2">
          {gen.map((g) => (
            <figure key={g.src} className="w-[72vw] shrink-0 snap-start sm:w-[300px]">
              <Image src={g.src} alt={g.alt} width={600} height={450} className="aspect-[4/3] w-full object-cover" sizes="300px" />
              <figcaption className="mt-2 flex items-baseline justify-between gap-2 border-t border-navy/15 pt-2">
                <span className="font-display text-sm font-semibold uppercase text-navy">{g.caption}</span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">Generated</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-sm text-navy/60">Seen enough? <Link href="/booking" className="font-medium text-navy underline underline-offset-4">Book a session <ArrowRight className="inline h-4 w-4" /></Link></p>
      </section>
      <FinalCta />
    </>
  );
}
