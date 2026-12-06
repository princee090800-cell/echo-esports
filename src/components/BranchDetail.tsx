"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { business, branchById, BRANCH_STORAGE_KEY } from "@/config/business";
import { Reveal, FinalCta, PageHead, CinematicImage } from "@/components/Shared";

export default function BranchDetail({ branchId, image, imageAlt }: { branchId: string; image: string; imageAlt: string }) {
  const b = branchById(branchId);
  const other = business.branches.find((x) => x.id !== branchId)!;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try { setSaved(localStorage.getItem(BRANCH_STORAGE_KEY) === branchId); } catch { /* ignore */ }
  }, [branchId]);

  const setAsBranch = () => {
    try { localStorage.setItem(BRANCH_STORAGE_KEY, branchId); setSaved(true); } catch { /* ignore */ }
  };

  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter={b.id === "basavanagudi" ? "01 / 02" : "02 / 02"} kicker={b.label} title={`${b.name}.`} copy={`${b.rating} ★ on Google (as listed) · ${b.status} · Hours ${b.hours} (as listed — confirm). ${b.address}`} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal><CinematicImage src={image} alt={imageAlt} caption={b.name} meta="Real venue photograph — supplied by the owner" ratio="aspect-[16/10]" /></Reveal>
            </div>
            <div className="flex flex-col justify-end gap-3 lg:col-span-4">
              <p className="serif-accent text-2xl text-brass">Your game. Your arena.</p>
              <Link href="/booking" className="btn-solid w-fit">Book this branch <ArrowRight className="h-4 w-4" /></Link>
              <button type="button" onClick={setAsBranch} className="btn-ghost w-fit">
                {saved ? <><Check className="h-4 w-4 text-brass" /> My branch — saved</> : "Set as my branch"}
              </button>
              <p className="flex items-center gap-2 text-sm text-ash"><Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" /> {b.rating} ★ on Google (as listed) · Source: {b.source}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-wide px-4 pb-20 sm:px-6 lg:px-10">
        <p className="eyebrow text-brass">At this branch</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-bone">What&apos;s here.</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-ash">Experiences listed for this branch. Details and availability are confirmed by the café — ask before you plan around a specific setup.</p>
        <div className="mt-10 grid gap-x-12 gap-y-0 border-t border-line md:grid-cols-2">
          {[
            ["PC Gaming", "Rows of PC stations in Echo's dark-blue halls. Hardware specs are not published — enquire to confirm the setup at this branch."],
            ["PlayStation 5", "Console gaming on PlayStation 5. Lounge details and game availability are confirmed by the café for your session."],
            ["Casual & Competitive", "From a casual drop-in to a ranked grind — the rooms host both. Tournaments appear on the events page only when the café confirms them."],
            ["Group Gaming", "Squad sessions side by side. Larger groups mention it in the booking notes and the café confirms the setup."],
            ["Snacks & Merch", "Venue photographs show drinks, snacks and Echo tees on the wall — ask the branch what's on offer today."],
            ["Coming soon — enquire", "Tournaments, memberships, food service and other extras are not confirmed — enquire and the café will tell you what's on."],
          ].map(([t, d], i) => (
            <div key={t} className="flex gap-4 border-b border-line py-5">
              <span className="font-mono text-sm font-bold text-brass">0{i + 1}</span>
              <div><h3 className="font-display text-xl font-semibold uppercase text-bone">{t}</h3><p className="mt-1 max-w-2xl text-sm leading-relaxed text-ash">{d}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="border border-line bg-coal p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold uppercase text-bone">Contact {b.name}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-ash"><Phone className="h-4 w-4 text-brass" aria-hidden="true" /><a href={b.phoneHref} className="hover:text-bone">{b.phoneDisplay}</a></p>
                <p className="mt-2 text-sm text-ash">Hours: {b.hours}{b.hoursVerified ? " (verified)" : " (as listed — confirm)"}</p>
                <p className="mt-2 text-sm text-ash">{b.metro}</p>
                <p className="mt-2 text-xs text-ash2">Source: {b.source}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-solid !px-4 !py-2.5 !text-[0.68rem]">Get directions</a>
                  <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 !text-[0.68rem]"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="overflow-hidden border border-line lg:col-span-7">
            <iframe title={`Map — Echo Esports Gaming Cafe, ${b.name}, Bengaluru`} src={b.mapsEmbed} className="h-full min-h-[280px] w-full border-0 grayscale invert-[0.92] contrast-[0.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <p className="mt-8 text-sm text-ash">
          Also playing at the other den?{" "}
          <Link href={`/locations/${other.id}`} className="font-medium text-bone underline underline-offset-4">{other.name} — {other.shortAddress}</Link>
          {" "}·{" "}
          <Link href="/locations" className="font-medium text-bone underline underline-offset-4">All locations</Link>
        </p>
      </section>
      <FinalCta />
    </>
  );
}
