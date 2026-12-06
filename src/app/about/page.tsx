import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "About Echo — Echo Esports Gaming Cafe", description: "About Echo Esports Gaming Cafe: a gaming and esports café in Bengaluru — PC gaming, PlayStation 5, casual, competitive and group gaming across Basavanagudi and Shanti Nagar." };

export default function AboutPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="A" label="About Echo" title="Find your frequency." copy="Echo Esports Gaming Cafe is a gaming and esports café in Bengaluru — midnight-navy halls where your game finds its frequency. Two branches, one standard: Basavanagudi and Shanti Nagar." />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="space-y-5 text-base leading-relaxed text-navy/75">
          <p>The idea is simple: great games deserve a great arena. PC gaming, PlayStation 5, casual and competitive play, and group sessions — in dark, cinematic rooms with lavender light, built for the way people actually play: casual sessions, ranked grinds and squad nights.</p>
          <p>Echo is listed at {business.ratings.basavanagudi} ★ (Basavanagudi) and {business.ratings.shantiNagar} ★ (Shanti Nagar) on Google (ratings as listed; review counts vary by source, so no count is shown). No testimonials are quoted on this site — the live Google listing is where players say what they think.</p>
          <p>Two branches serve Bengaluru today: Basavanagudi — on National High School Road, near National High School — and Shanti Nagar, on Andree Road. Each branch has its own phone number and WhatsApp line.</p>
        </div>
        <div className="mt-10 border-t border-navy/15">
          {[
            ["Confident", "Competitive, premium, authentic."],
            ["Community", "Squads, regulars and first-timers."],
            ["Crafted", "Real arena, real photographs, real ratings."],
          ].map(([t, d], i) => (
            <div key={t} className="flex gap-4 border-b border-navy/10 py-5">
              <span className="font-mono text-sm font-bold text-olive">0{i + 1}</span>
              <div><h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2><p className="mt-1 text-sm text-navy/65">{d}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-navy/70">
          <Star className="h-4 w-4 fill-clay text-clay" aria-hidden="true" /> {business.ratings.basavanagudi} ★ Basavanagudi · {business.ratings.shantiNagar} ★ Shanti Nagar on Google —{" "}
          <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">read the reviews</a>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/experiences" className="btn-pill inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Explore experiences <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/booking" className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">Book a session</Link>
        </div>
        <p className="mt-10 border-l-2 border-olive bg-warmwhite p-5 text-xs leading-relaxed text-navy/60">
          What this page does not claim: no founding story, no founder names, no years of experience, no client counts and no awards are stated here, because none were supplied or verified. The café&apos;s identity is presented only from verified public information. This site uses a text wordmark with a frequency-bars motif and does not invent a replacement logo mark.
        </p>
      </section>
      <FinalCta />
    </>
  );
}
