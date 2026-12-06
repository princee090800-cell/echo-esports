import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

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

// Shared template for experience / service pages: dark hero with a real or
// generated image, highlights, an honest availability note, and booking CTAs.
export default function ExperiencePage({ eyebrow, title, copy, image, imageAlt, imageCaption, highlights, availabilityNote, ctaExperience }: Props) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 lg:pt-32">
        <div className="hex-bg absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="eyebrow text-clay">{eyebrow}</p>
            <h1 className="hero-display mt-4 text-[clamp(3rem,8vw,6.5rem)] font-semibold text-warmwhite">{title}</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-warmwhite/80">{copy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-crimson">Book a Session <ArrowRight className="h-4 w-4" /></Link>
              <a href={business.branches[0].whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-sm border border-warmwhite/15">
                <Image src={image} alt={imageAlt} width={1600} height={1100} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority={false} />
              </div>
              <p className="mt-2 text-xs text-warmwhite/50">{imageCaption}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading eyebrow="What's included" title="The details." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {highlights.map(([t, d]) => (
            <Reveal key={t}>
              <div className="h-full rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-6">
            <p className="font-display text-2xl font-semibold uppercase text-navy">Availability &amp; rates</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-navy/65">{availabilityNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book{ctaExperience ? ` ${ctaExperience}` : ""} <ArrowRight className="h-4 w-4" /></Link>
              <a href={business.branches[0].phoneHref} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-cream"><Phone className="h-4 w-4" /> Call {business.branches[0].name}</a>
              <a href={business.branches[1].phoneHref} className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-cream"><Phone className="h-4 w-4" /> Call {business.branches[1].name}</a>
            </div>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
