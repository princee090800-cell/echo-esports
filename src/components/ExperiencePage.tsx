import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, FinalCta, PageHead } from "@/components/Shared";
import { EditorialPlate } from "@/components/Features";

type Props = {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  highlights: [string, string][];
  availabilityNote: string;
  ctaExperience?: string;
};

/* Shared template for experience / service pages — REDESIGN: pearl header with
   editorial PageHead + framed plate (offset frame, caption rail), highlights
   as numbered list-rows. No dark hero, no hex pattern, no 2-col cards. */
export default function ExperiencePage({ eyebrow, title, copy, image, imageAlt, imageCaption, highlights, availabilityNote, ctaExperience }: Props) {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="E" label={eyebrow} title={title} copy={copy} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal><EditorialPlate src={image} alt={imageAlt} caption={imageCaption} meta="See caption — real or generated as labelled" /></Reveal>
            </div>
            <div className="flex flex-col justify-end gap-3 lg:col-span-5">
              <Link href="/booking" className="btn-pill inline-flex w-fit items-center gap-2 bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book a session <ArrowRight className="h-4 w-4" /></Link>
              <a href={business.branches[0].whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex w-fit items-center gap-2 border border-navy/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-olive">What&apos;s included</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">The details.</h2>
        <div className="mt-8 border-t border-navy/15">
          {highlights.map(([t, d], i) => (
            <div key={t} className="flex gap-4 border-b border-navy/10 py-5">
              <span className="font-mono text-sm font-bold text-olive">0{i + 1}</span>
              <div><h3 className="font-display text-xl font-semibold uppercase text-navy">{t}</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-navy/65">{d}</p></div>
            </div>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 border-l-2 border-olive bg-warmwhite p-6">
            <p className="font-display text-2xl font-semibold uppercase text-navy">Availability &amp; rates</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy/65">{availabilityNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/booking" className="btn-pill inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book{ctaExperience ? ` ${ctaExperience}` : ""} <ArrowRight className="h-4 w-4" /></Link>
              <a href={business.branches[0].phoneHref} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite"><Phone className="h-4 w-4" /> Call {business.branches[0].name}</a>
              <a href={business.branches[1].phoneHref} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite"><Phone className="h-4 w-4" /> Call {business.branches[1].name}</a>
            </div>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
