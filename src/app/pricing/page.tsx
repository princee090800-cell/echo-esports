import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

// No rates are published on the café's official website, so this page shows
// NO prices and NO calculator — every rate is an enquiry. Third-party
// directories quote varying ranges (₹60–150/hr); those are directory claims,
// not the café's rates, so they are NOT used here (see VERIFICATION.md).

const rateCards = [
  { t: "PC Gaming", d: "PC gaming sessions at either branch. Hardware specs are not published — enquire to confirm the setup and current rates at your branch.", cta: "/pc-gaming" },
  { t: "PlayStation 5", d: "Console sessions for your squad. Lounge details and game availability are confirmed by the café for your session — enquire for current rates.", cta: "/console-gaming" },
  { t: "Casual Gaming", d: "Drop in for a casual session — no pressure, no ranked grind. Enquire for current rates at your branch.", cta: "/games" },
  { t: "Competitive Gaming", d: "Ranked grinds and competitive play in rooms built for focus. Enquire for current rates and open slots.", cta: "/events" },
  { t: "Group & Squad", d: "Group sessions with friends side by side. Larger groups mention it in the booking notes — the café confirms group pricing per session.", cta: "/squad-booking" },
  { t: "Private Group Bookings", d: "Private blocks for birthdays and group events. Packages and pricing are confirmed per enquiry — no fixed packages are published.", cta: "/squad-booking" },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Gaming rates & packages" title="Your session. Your way." copy={business.pricing.note} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rateCards.map((c) => (
            <Reveal key={c.t}>
              <article className="relative flex h-full flex-col overflow-hidden rounded-md border-2 border-dashed border-navy/35 bg-warmwhite p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Admit one · Echo</p>
                <h2 className="display mt-3 text-3xl font-semibold text-navy">{c.t}</h2>
                <p className="mt-3"><span className="font-display text-4xl font-semibold text-navy">Enquire</span> <span className="font-mono text-xs uppercase tracking-wider text-navy/60">for current rates</span></p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/65">{c.d}</p>
                <Link href={c.cta} className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">Learn more <ArrowRight className="h-4 w-4" /></Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 rounded-sm border border-navy/15 bg-navy p-6 text-warmwhite sm:p-8">
            <h2 className="font-display text-3xl font-semibold uppercase">How pricing works here</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-warmwhite/75">
              The café does not publish rates on its website, so this site shows no prices and no cost calculator — anything else would be invented. Ask on WhatsApp or call your branch and the café will confirm the current rate for your experience, branch and session length. Final pricing is always subject to confirmation by the café.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-crimson">Book &amp; Confirm Rates <ArrowRight className="h-4 w-4" /></Link>
              <a href={business.branches[0].whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">Ask Basavanagudi on WhatsApp</a>
              <a href={business.branches[1].whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">Ask Shanti Nagar on WhatsApp</a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              ["Single-player sessions", "Enquire for current rates."],
              ["Group & squad sessions", "Enquire for current rates — the café confirms group pricing per session."],
              ["Memberships", "Not confirmed — no membership scheme is published. Enquire if you want to be told when one opens."],
              ["Tournaments & events", "Not confirmed — no events are announced yet. Enquire about private group bookings instead."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h3 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-navy/55">No fake discounts, no false urgency, no invented savings. {business.pricing.note}</p>
        </Reveal>
      </section>
      <FinalCta />
    </>
  );
}
