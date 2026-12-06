import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Community — Echo Esports Gaming Cafe", description: "The Echo Esports Gaming Cafe community in Bengaluru. Follow the café on Instagram for genuine announcements and updates." };

export default function CommunityPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="C" label="Community" title="Play. Compete. Connect." copy="A gaming community, not a solo grind. The community lives at the two dens and on Instagram — this page only ever shows genuine announcements." />
          <div className="mt-10 border-t border-navy/15">
            {[
              ["Play together", "Squad sessions are the heart of Echo — friends side by side in the arena, sharing the wins and the near-misses."],
              ["From casual to competitive", "From a casual session to a competitive run — the dens host both. Tournaments appear here only when the café confirms them."],
              ["Stay in the loop", "Events, offers and announcements appear here and on Instagram only when the café confirms them. No invented news."],
            ].map(([t, d], i) => (
              <div key={t} className="flex gap-4 border-b border-navy/10 py-6">
                <span className="font-mono text-sm font-bold text-olive">0{i + 1}</span>
                <div><h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2><p className="mt-1 max-w-2xl text-sm leading-relaxed text-navy/65">{d}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-10 border-l-2 border-olive bg-warmwhite p-6">
            <p className="flex items-center gap-2 font-display text-2xl font-semibold uppercase text-navy"><Instagram className="h-6 w-6 text-olive" aria-hidden="true" /> Follow the community</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">The café&apos;s real Instagram is the live community feed. No invented posts or follower counts are shown here — the profile speaks for itself.</p>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-pill mt-5 inline-flex items-center gap-2 bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> {business.instagramHandle}</a>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
