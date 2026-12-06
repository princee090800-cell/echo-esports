import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";
import { BranchCompare } from "@/components/Features";

export const metadata: Metadata = { title: "Locations — Echo Esports Gaming Cafe", description: "Echo Esports Gaming Cafe in Bengaluru: Basavanagudi (National High School Road) and Shanti Nagar (Andree Road). Compare branches, hours, phones and ratings." };

export default function LocationsPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Locations" kicker="Two branches — Bengaluru" title="Two dens. One frequency." copy="Basavanagudi and Shanti Nagar, Bengaluru. Compare them side by side, then pick your arena — your choice carries into booking." />
          <div className="mt-12"><BranchCompare /></div>
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            {business.branches.map((b, i) => (
              <article key={b.id} className="border border-line bg-ink p-6 sm:p-8">
                <p className="flex items-baseline justify-between">
                  <span className="font-mono text-xs font-bold text-brass">0{i + 1} — {b.label} · {b.status}</span>
                  <span className="font-display text-xl font-semibold text-bone">{b.rating} ★</span>
                </p>
                <h2 className="display mt-4 text-3xl font-semibold text-bone">{b.shortAddress}</h2>
                <p className="mt-3 flex gap-2 text-sm leading-relaxed text-ash"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />{b.address}</p>
                <p className="mt-3 text-sm text-ash">{b.metro}</p>
                <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">Hours: {b.hours} (as listed — confirm) · Source: {b.source}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-solid !px-4 !py-2.5 !text-[0.68rem]">Directions</a>
                  <a href={b.phoneHref} className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><Phone className="h-3.5 w-3.5" /> Call</a>
                  <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                  <Link href={`/locations/${b.id}`} className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]">View branch <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 overflow-hidden border border-line">
            <iframe title="Map — Echo Esports Gaming Cafe, Basavanagudi, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[320px] w-full border-0 grayscale invert-[0.92] contrast-[0.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="mt-2 text-xs text-ash2">Map loads from Google Maps. For live directions, use the Get Directions button above.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
