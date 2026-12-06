import type { Metadata } from "next";
import Link from "next/link";
import { CalendarX, Instagram, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Events & Tournaments — Echo Esports Gaming Cafe", description: "Esports events and tournaments at Echo Esports Gaming Cafe, Bengaluru. No events are announced yet — check Instagram for the first announcement." };

export default function EventsPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="E" label="Esports events" title="What's on." copy="Genuine announcements only. This page stays empty until the café confirms a real event." />
          <div className="mt-10 border-t border-navy/15">
            <div className="flex gap-4 border-b border-navy/10 py-6">
              <span className="font-mono text-sm font-bold text-olive">00</span>
              <div>
                <p className="flex items-center gap-2 font-display text-2xl font-semibold uppercase text-navy"><CalendarX className="h-6 w-6 text-olive" aria-hidden="true" /> No events announced yet</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">No tournaments, prize pools, sponsors or dates are listed here, because none have been confirmed. When the café announces an event, it will appear here with real details — and on Instagram first.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive"><Instagram className="h-4 w-4" /> Check Instagram for announcements</a>
                  <Link href="/squad-booking" className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-warmwhite">Squad &amp; group bookings <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
