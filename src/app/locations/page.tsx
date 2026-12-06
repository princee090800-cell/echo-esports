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
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="02" label="Locations" title="Two dens. One frequency." copy="Basavanagudi and Shanti Nagar, Bengaluru. Compare them side by side, then pick your arena — your choice carries into booking." />
          <div className="mt-10"><BranchCompare /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="border-t border-navy/15">
          {business.branches.map((b, i) => (
            <div key={b.id} className="grid gap-3 border-b border-navy/10 py-6 lg:grid-cols-12 lg:items-baseline">
              <span className="font-mono text-sm font-bold text-olive lg:col-span-1">0{i + 1}</span>
              <div className="lg:col-span-4">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">{b.label} · {b.status} · {b.rating} ★</p>
                <h2 className="display mt-1 text-2xl font-semibold text-navy">{b.shortAddress}</h2>
              </div>
              <p className="flex gap-2 text-sm leading-relaxed text-navy/70 lg:col-span-4"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />{b.address}</p>
              <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Directions</a>
                <a href={b.phoneHref} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite"><Phone className="h-3.5 w-3.5" /> Call</a>
                <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                <Link href={`/locations/${b.id}`} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-warmwhite">View branch <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
              <p className="text-xs text-navy/55 lg:col-span-12 lg:pl-[8.333%]">Hours: {b.hours} (as listed — confirm) · Source: {b.source}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 overflow-hidden border border-navy/15">
          <iframe title="Map — Echo Esports Gaming Cafe, Basavanagudi, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[320px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <p className="mt-2 text-xs text-navy/50">Map loads from Google Maps. For live directions, use the Get Directions button above.</p>
      </section>
      <FinalCta />
    </>
  );
}
