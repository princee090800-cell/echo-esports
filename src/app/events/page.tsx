import type { Metadata } from "next";
import Link from "next/link";
import { CalendarX, Instagram, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

export const metadata: Metadata = { title: "Events & Tournaments — Echo Esports Gaming Cafe", description: "Esports events and tournaments at Echo Esports Gaming Cafe, Bengaluru. No events are announced yet — check Instagram for the first announcement." };

export default function EventsPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Esports events" title="What's on." copy="Genuine announcements only. This page stays empty until the café confirms a real event." />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-sm border border-dashed border-navy/30 bg-cream p-8 text-center sm:p-12">
            <CalendarX className="mx-auto h-10 w-10 text-olive" aria-hidden="true" />
            <h2 className="display mt-5 text-4xl font-semibold text-navy">No events announced yet</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-navy/65">
              No tournaments, prize pools, sponsors or dates are listed here, because none have been confirmed. When the café announces an event, it will appear here with real details — and on Instagram first.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> Check Instagram for announcements</a>
              <Link href="/squad-booking" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">Squad &amp; Group Bookings <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
