import type { Metadata } from "next";
import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Contact — Echo Esports Gaming Cafe", description: "Contact Echo Esports Gaming Cafe, Bengaluru: Basavanagudi +91 99645 59967, Shanti Nagar +91 96322 68188 — call, WhatsApp, or visit." };

export default function ContactPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Contact" kicker="Talk to the den" title="Talk to the den." copy="Call, WhatsApp, or walk in. Each branch has its own number — the café confirms availability, pricing and game availability directly." />
          <div className="mt-12 border-t border-line">
            {business.branches.map((b, i) => (
              <a key={b.id} href={b.phoneHref} className="group grid gap-2 border-b border-line py-7 transition-colors hover:bg-coal sm:grid-cols-12 sm:items-baseline sm:px-4">
                <span className="font-mono text-sm font-bold text-brass sm:col-span-1">0{i + 1}</span>
                <span className="display text-2xl font-semibold text-bone group-hover:text-brass sm:col-span-3">Call {b.name}</span>
                <span className="font-medium text-bone sm:col-span-3">{b.phoneDisplay}</span>
                <span className="text-sm text-ash sm:col-span-5">Fastest way to confirm availability. Hours {b.hours} (as listed — confirm).</span>
              </a>
            ))}
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="group grid gap-2 border-b border-line py-7 transition-colors hover:bg-coal sm:grid-cols-12 sm:items-baseline sm:px-4">
              <span className="font-mono text-sm font-bold text-brass sm:col-span-1">03</span>
              <span className="display flex items-center gap-2 text-2xl font-semibold text-bone group-hover:text-brass sm:col-span-3"><Instagram className="h-5 w-5 text-brass" aria-hidden="true" /> Instagram</span>
              <span className="font-medium text-bone sm:col-span-3">{business.instagramHandle}</span>
              <span className="text-sm text-ash sm:col-span-5">Offers, announcements and the live feed.</span>
            </a>
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12">
            {business.branches.map((b) => (
              <article key={b.id} className="border border-line bg-ink p-6 sm:p-8 lg:col-span-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-brass">{b.label} · {b.status} · {b.rating} ★</p>
                <h2 className="display mt-2 text-3xl font-semibold text-bone">{b.shortAddress}</h2>
                <p className="mt-2 flex gap-2 text-sm leading-relaxed text-ash"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />{b.address}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-ash"><Clock className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" /> {b.hours}{b.hoursVerified ? " (verified)" : ` (${business.hoursNote})`}</p>
                <p className="mt-2 text-sm text-ash">{b.metro}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-solid !px-4 !py-2.5 !text-[0.68rem]">Get directions</a>
                  <a href={b.phoneHref} className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]">Call</a>
                  <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><MessageCircle className="mr-1 inline h-3.5 w-3.5" />WhatsApp</a>
                </div>
              </article>
            ))}
            <div className="overflow-hidden border border-line lg:col-span-2 lg:hidden">
              <iframe title="Map — Echo Esports Gaming Cafe, Basavanagudi, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[320px] w-full border-0 grayscale invert-[0.92] contrast-[0.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <div className="mt-8 hidden overflow-hidden border border-line lg:block">
            <iframe title="Map — Echo Esports Gaming Cafe, Basavanagudi, Bengaluru" src={business.branches[0].mapsEmbed} className="h-[360px] w-full border-0 grayscale invert-[0.92] contrast-[0.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <p className="mt-2 text-xs text-ash2">Map loads from Google Maps. For live directions, use the Get Directions button above. WhatsApp numbers are the branches&apos; public numbers — please confirm with the café that a number accepts WhatsApp messages.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
