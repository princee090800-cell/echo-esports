import type { Metadata } from "next";
import Link from "next/link";
import { CalendarX, Instagram, ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Events & Tournaments — Echo Esports Gaming Cafe", description: "Esports events and tournaments at Echo Esports Gaming Cafe, Bengaluru. No events are announced yet — check Instagram for the first announcement." };

export default function EventsPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Events" kicker="Tournaments & events" title="What's on." copy="Genuine announcements only. This page stays empty until the café confirms a real event — no dates, prize pools or sponsors are invented here." />
          <div className="mt-12 border-t border-line">
            <div className="flex gap-4 border-b border-line py-8">
              <span className="font-mono text-sm font-bold text-brass">00</span>
              <div>
                <p className="flex items-center gap-3 font-display text-2xl font-semibold uppercase text-bone sm:text-3xl"><CalendarX className="h-7 w-7 text-brass" aria-hidden="true" /> No events announced yet</p>
                <p className="serif-accent mt-3 text-2xl text-brass">The calendar is quiet — for now.</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">
                  No tournaments, prize pools, sponsors or dates are listed here, because none have been confirmed. Third-party guides mention weekly scrims, but no dated, owner-confirmed event exists — so nothing is advertised. When the café announces an event, it will appear here with real details — and on Instagram first.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-solid"><Instagram className="h-4 w-4" /> Follow {business.instagramHandle} for announcements</a>
                  <Link href="/booking" className="btn-ghost">Book a group session <ArrowRight className="h-4 w-4" /></Link>
                </div>
                <p className="mt-5 max-w-2xl text-xs leading-relaxed text-ash2">
                  Planning a private or group booking? Enquire through the booking page and mention it in the notes — the café confirms whether it can host your group. Private bookings are an enquiry, not an advertised service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
