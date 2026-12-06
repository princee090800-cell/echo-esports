import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead, ChapterHead } from "@/components/Shared";
import { HowItWorks, Faq } from "@/components/Features";

export const metadata: Metadata = { title: "Pricing — Echo Esports Gaming Cafe", description: "Echo Esports Gaming Cafe pricing: no rates are published on the café's official website, so no prices are shown. Enquire for current rates per branch and per session." };

export default function PricingPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Pricing" kicker="Pricing & packages" title="Enquire for current rates." copy={business.pricing.note} meta="No memberships or special offers are verified — ask the café what is on." />
          {/* Location switch — Basavanagudi / Shanti Nagar toggle */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {business.branches.map((b, i) => (
              <article key={b.id} className="border border-line bg-coal p-6 sm:p-8">
                <p className="flex items-baseline justify-between">
                  <span className="font-mono text-xs font-bold text-brass">0{i + 1} — {b.label}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">{b.rating} ★ on Google</span>
                </p>
                <h2 className="display mt-4 text-3xl font-semibold text-bone">{b.name}</h2>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-ash"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />{b.address}</p>
                <p className="mt-2 text-sm text-ash">Hours: {b.hours} (as listed — confirm) · {b.phoneDisplay}</p>
                <div className="mt-6 border-t border-line">
                  {[
                    ["Hourly PC", "PC gaming sessions — enquire for the current hourly rate at this branch."],
                    ["Hourly PS5", "Console sessions for your squad — enquire for the current session rate."],
                    ["Extended sessions", "Longer sessions and multi-hour blocks — enquire for current rates and availability."],
                    ["Group packages", "Group sessions with friends side by side — enquire for current rates and setup."],
                    ["Memberships & special offers", "No memberships or special offers are verified — ask the café what is on, if anything."],
                  ].map(([t, d]) => (
                    <div key={t} className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <span className="font-display text-lg font-semibold uppercase text-bone">{t}</span>
                      <span className="max-w-md text-sm leading-relaxed text-ash sm:text-right">{d}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/booking" className="btn-solid">Enquire at {b.name} <ArrowRight className="h-4 w-4" /></Link>
                  <a href={b.phoneHref} className="btn-ghost">Call {b.phoneDisplay}</a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-2xl border-l-2 border-brass pl-4 text-sm leading-relaxed text-ash">
            Contact Echo Esports for current gaming rates and availability. Third-party directories quote varying ranges — those are directory claims, not the café&apos;s rates, so they are not used here. No fake discounts, no false urgency, no invented price list.
          </p>
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <ChapterHead chapter="How it works" kicker="How booking works" title="Three steps. No account." />
          <div className="mt-10"><HowItWorks /></div>
          <div className="mt-16"><Faq /></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
