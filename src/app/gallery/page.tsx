import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = { title: "Gallery — Echo Esports Gaming Cafe", description: "Real venue photographs from Echo Esports Gaming Cafe, Bengaluru, plus generated product photography. Real photos are labelled as real; generated images are never presented as the venue." };

export default function GalleryPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Photo & video gallery" title="Inside the den." copy="Real venue photographs supplied by the owner, plus generated product photography for the gear. Every image is labelled honestly — real photos are real, generated images are never presented as the venue." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 70}>
              <figure className="overflow-hidden rounded-sm border border-navy/15 bg-warmwhite">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  {g.real && <span className="absolute left-3 top-3 rounded-sm bg-signature px-2 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.16em] text-warmwhite">Real photo</span>}
                </div>
                <figcaption className="p-4">
                  <p className="text-sm font-medium text-navy">{g.caption}</p>
                  <p className="mt-1 text-xs text-navy/55">{g.real ? "Real venue photograph — supplied by the owner." : "Supplemental photograph — generated for this site, or a product reference supplied by the owner; not a venue photograph."}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
