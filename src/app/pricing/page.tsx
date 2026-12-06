import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";
import { HowItWorks, Faq } from "@/components/Features";

export const metadata: Metadata = { title: "Pricing — Echo Esports Gaming Cafe", description: "Echo Esports Gaming Cafe pricing: no rates are published on the café's official website, so no prices are shown. Enquire for current rates per branch and per session." };

export default function PricingPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="P" label="Pricing" title="Enquire for current rates." copy={business.pricing.note} />
          <div className="mt-10 border-t border-navy/15">
            {[
              { t: "PC Gaming", d: "PC gaming sessions. Enquire for current hourly rates at your branch.", href: "/pc-gaming" },
              { t: "PlayStation 5", d: "Console sessions for your squad. Enquire for current session rates.", href: "/console-gaming" },
              { t: "Group & Squad", d: "Group sessions with friends side by side. Enquire for current rates and setup.", href: "/squad-booking" },
            ].map((c, i) => (
              <div key={c.t} className="grid gap-2 border-b border-navy/10 py-6 sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-sm font-bold text-olive sm:col-span-1">0{i + 1}</span>
                <span className="display text-2xl font-semibold text-navy sm:col-span-3">{c.t}</span>
                <span className="text-sm leading-relaxed text-navy/65 sm:col-span-4">{c.d}</span>
                <span className="font-display text-2xl font-semibold uppercase text-navy sm:col-span-2">Enquire</span>
                <span className="sm:col-span-2 sm:text-right"><Link href="/booking" className="btn-pill inline-flex items-center gap-2 bg-navy px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Request rates <ArrowRight className="h-3.5 w-3.5" /></Link></span>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl border-l-2 border-olive pl-4 text-sm leading-relaxed text-navy/65">Third-party directories quote varying ranges — those are directory claims, not the café&apos;s rates, so they are not used here. No fake discounts, no false urgency, no invented price list.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-olive">How booking works</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">Three steps. No account.</h2>
        <div className="mt-10"><HowItWorks /></div>
        <div className="mt-14"><Faq /></div>
      </section>
      <FinalCta />
    </>
  );
}
