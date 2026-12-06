import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Community — Echo Esports Gaming Cafe", description: "The Echo Esports Gaming Cafe community in Bengaluru. Follow the café on Instagram for genuine announcements and updates." };

export default function CommunityPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Community" title="Play. Compete. Connect." copy="A gaming community, not a solo grind. The community lives at the two dens and on Instagram — this page only ever shows genuine announcements." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Play together", "Squad sessions are the heart of Echo — friends side by side in the arena, sharing the wins and the near-misses."],
            ["From casual to competitive", "From a casual session to a competitive run — the dens host both. Tournaments appear here only when the café confirms them."],
            ["Stay in the loop", "Events, offers and announcements appear here and on Instagram only when the café confirms them. No invented news."],
          ].map(([t, d]) => (
            <Reveal key={t}>
              <article className="h-full rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 rounded-sm border border-dashed border-navy/30 bg-cream p-8 text-center">
            <Instagram className="mx-auto h-8 w-8 text-olive" aria-hidden="true" />
            <h2 className="display mt-4 text-3xl font-semibold text-navy">Follow the community</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-navy/65">The café&apos;s real Instagram is the live community feed. No invented posts or follower counts are shown here — the profile speaks for itself.</p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> {business.instagramHandle}</a>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
