"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";
import { GameRequestForm } from "@/components/Features";

export default function GamesPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="G" label="Game library" title="What do you want to play?" copy="No catalogue is claimed here — the café confirms which titles are available for your session. Tell us the game and the branch, and we'll confirm it." />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-olive">Request a title</p>
              <p className="mt-4 text-base leading-relaxed text-navy/70">Pick a genre, name the title, choose your branch — your request opens as a WhatsApp message to the branch. Nothing is sent until you press send.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {business.gameRequestGenres.map((g) => (
                  <span key={g} className="btn-pill border border-navy/25 bg-warmwhite px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-navy">{g}</span>
                ))}
              </div>
              <p className="mt-6 border-l-2 border-olive pl-4 text-sm leading-relaxed text-navy/65">Screen content in venue photographs is not a catalogue. A title is only confirmed when the branch says so.</p>
            </div>
            <div className="lg:col-span-7"><GameRequestForm /></div>
          </div>
          <p className="mt-10 text-sm text-navy/60">Prefer to book first and ask later? <Link href="/booking" className="font-medium text-navy underline underline-offset-4">Book a session <ArrowRight className="inline h-4 w-4" /></Link> and mention the game in the booking notes.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
