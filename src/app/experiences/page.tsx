import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experiences } from "@/config/business";
import { FinalCta, PageHead } from "@/components/Shared";
import { FrequencyMatcher } from "@/components/Features";

export const metadata: Metadata = { title: "Experiences — Echo Esports Gaming Cafe", description: "Five ways to play at Echo Esports Gaming Cafe, Bengaluru: PC gaming, PlayStation 5, casual, competitive and group gaming." };

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-cream pb-14 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PageHead index="01" label="Experiences" title="Five ways in." copy="PC gaming, PlayStation 5, casual, competitive and group play — across Basavanagudi and Shanti Nagar. Pick a row and book." />
          <div className="mt-10 border-t border-navy/15">
            {experiences.map((e, i) => (
              <Link key={e.id} href={e.href} className="group grid gap-2 border-b border-navy/10 py-6 transition-colors hover:bg-warmwhite sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-sm font-bold text-olive sm:col-span-1">0{i + 1}</span>
                <span className="display text-2xl font-semibold text-navy group-hover:text-olive sm:col-span-3 sm:text-3xl">{e.name}</span>
                <span className="text-sm leading-relaxed text-navy/65 sm:col-span-5">{e.description}</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/55 sm:col-span-2">{e.players}{e.note ? ` · ${e.note}` : ""}</span>
                <span className="hidden font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy group-hover:translate-x-1 sm:col-span-1 sm:block sm:text-right">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-olive">Not sure where to start?</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">Find your frequency.</h2>
        <div className="mt-8"><FrequencyMatcher /></div>
        <p className="mt-8 text-sm text-navy/60">Still deciding? <Link href="/booking" className="font-medium text-navy underline underline-offset-4">Book a session <ArrowRight className="inline h-4 w-4" /></Link> — the café confirms availability and rates after you send the enquiry.</p>
      </section>
      <FinalCta />
    </>
  );
}
