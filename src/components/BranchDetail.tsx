"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { business, branchById, BRANCH_STORAGE_KEY } from "@/config/business";
import { Reveal, SectionHeading, FinalCta } from "@/components/Shared";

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
      <section className="relative overflow-hidden bg-navy pb-16 pt-28 lg:pt-32">
        <div className="hex-bg absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="eyebrow text-clay">{b.label}</p>
            <h1 className="hero-display mt-4 text-[clamp(3rem,8vw,6.5rem)] font-semibold text-warmwhite">{b.name}.</h1>
            <p className="mt-4 flex items-center gap-2 text-warmwhite/80"><Star className="h-5 w-5 fill-clay text-clay" /> {b.rating} ★ on Google (as listed) · {b.status}</p>
            <p className="mt-4 flex gap-2 leading-relaxed text-warmwhite/80"><MapPin className="mt-1 h-5 w-5 shrink-0 text-clay" />{b.address}</p>
            <p className="mt-3 text-warmwhite/70">Hours: {b.hours} (as listed — confirm)</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="inline-flex items-center gap-2 rounded-sm bg-signature px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-crimson">Book This Branch <ArrowRight className="h-4 w-4" /></Link>
              <button type="button" onClick={setAsBranch} className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/40 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-warmwhite/10">
                {saved ? <><Check className="h-4 w-4 text-clay" /> My Branch — Saved</> : "Set as My Branch"}
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-sm border border-warmwhite/15">
                <Image src={image} alt={imageAlt} width={1600} height={1100} className="aspect-[3/2] w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <p className="mt-2 text-xs text-warmwhite/50">Real venue photograph — supplied by the owner.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading eyebrow="At this branch" title="What's here." copy="Experiences listed for this branch. Details and availability are confirmed by the café — ask before you plan around a specific setup." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            ["PC Gaming", "Rows of PC stations in Echo's dark-blue halls. Hardware specs are not published — enquire to confirm the setup at this branch."],
            ["PlayStation 5", "Console gaming on PlayStation 5. Lounge details and game availability are confirmed by the café for your session."],
            ["Casual & Competitive", "From a casual drop-in to a ranked grind — the rooms host both. Tournaments appear on the events page only when the café confirms them."],
            ["Group Gaming", "Squad sessions side by side. Larger groups mention it in the booking notes and the café confirms the setup."],
            ["Snacks & Merch", "Venue photographs show drinks, snacks and Echo tees on the wall — ask the branch what's on offer today."],
            ["Coming soon — enquire", "Tournaments, memberships, food service and other extras are not confirmed — enquire and the café will tell you what's on."],
          ].map(([t, d]) => (
            <Reveal key={t}>
              <div className="h-full rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="rounded-sm border border-navy/15 bg-warmwhite p-6">
              <h2 className="font-display text-2xl font-semibold uppercase text-navy">Contact {b.name}</h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-navy/70"><Phone className="h-4 w-4 text-olive" /><a href={b.phoneHref} className="hover:text-navy">{b.phoneDisplay}</a></p>
              <p className="mt-2 text-sm text-navy/70">Hours: {b.hours}{b.hoursVerified ? " (verified)" : " (as listed — confirm)"}</p>
              <p className="mt-2 text-xs text-navy/50">Source: {b.source}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Get Directions</a>
                <a href={b.whatsappBase} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-4 py-2.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-navy hover:bg-cream"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-sm border border-navy/15">
              <iframe title={`Map — Echo Esports Gaming Cafe, ${b.name}, Bengaluru`} src={b.mapsEmbed} className="h-full min-h-[260px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </Reveal>
        <p className="mt-8 text-sm text-navy/60">
          Also playing at the other den?{" "}
          <Link href={`/locations/${other.id}`} className="font-medium text-navy underline underline-offset-4">{other.name} — {other.shortAddress}</Link>
          {" "}·{" "}
          <Link href="/locations" className="font-medium text-navy underline underline-offset-4">All locations</Link>
        </p>
      </section>
      <FinalCta />
    </>
  );
}
