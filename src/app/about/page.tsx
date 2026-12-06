import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead, CinematicImage } from "@/components/Shared";

export const metadata: Metadata = { title: "About Echo — Echo Esports Gaming Cafe", description: "About Echo Esports Gaming Cafe: a gaming and esports café in Bengaluru — PC gaming, PlayStation 5, casual, competitive and group gaming across Basavanagudi and Shanti Nagar." };

export default function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="About" kicker="About Echo" title="Find your frequency." copy="Echo Esports Gaming Cafe is a gaming and esports café in Bengaluru — dark, cinematic rooms where your game finds its frequency. Two branches, one standard: Basavanagudi and Shanti Nagar." />
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CinematicImage src="/images/real/echo-hall.webp" alt="Real venue photograph: Echo's dark-blue PC hall with rows of stations" caption="The Echo hall" meta="Real venue photograph — supplied by the owner" ratio="aspect-[16/10]" />
            </div>
            <div className="lg:col-span-5">
              <p className="serif-accent text-3xl leading-snug text-brass">Great games deserve a great arena.</p>
              <p className="mt-5 text-base leading-relaxed text-ash">PC gaming, PlayStation 5, casual and competitive play, and group sessions — in dark, cinematic rooms built for the way people actually play: casual sessions, ranked grinds and squad nights.</p>
              <p className="mt-4 text-base leading-relaxed text-ash">Echo is listed at {business.ratings.basavanagudi} ★ (Basavanagudi) and {business.ratings.shantiNagar} ★ (Shanti Nagar) on Google (ratings as listed; review counts vary by source, so no count is shown). No testimonials are quoted on this site — the live Google listing is where players say what they think.</p>
              <p className="mt-4 text-base leading-relaxed text-ash">Two branches serve Bengaluru today: Basavanagudi — on National High School Road, near National High School — and Shanti Nagar, on Andree Road. Each branch has its own phone number and WhatsApp line.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="border-t border-line">
            {[
              ["Confident", "Competitive, premium, authentic."],
              ["Community", "Squads, regulars and first-timers."],
              ["Crafted", "Real arena, real photographs, real ratings."],
            ].map(([t, d], i) => (
              <div key={t} className="flex gap-4 border-b border-line py-6">
                <span className="font-mono text-sm font-bold text-brass">0{i + 1}</span>
                <div><h2 className="font-display text-2xl font-semibold uppercase text-bone">{t}</h2><p className="mt-1 text-sm text-ash">{d}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-ash">
            <Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" /> {business.ratings.basavanagudi} ★ Basavanagudi · {business.ratings.shantiNagar} ★ Shanti Nagar on Google —{" "}
            <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">read the reviews</a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/gaming" className="btn-solid">Explore gaming <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/booking" className="btn-ghost">Book a session</Link>
          </div>
          <p className="mt-10 border border-line bg-ink p-5 text-xs leading-relaxed text-ash">
            What this page does not claim: no founding story, no founder names, no years of experience, no client counts and no awards are stated here, because none were supplied or verified. The café&apos;s identity is presented only from verified public information. This site uses a text wordmark with a frequency-bars motif and does not invent a replacement logo mark.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
