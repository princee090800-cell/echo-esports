import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, ChapterHead, FinalCta, PageHead, CinematicImage } from "@/components/Shared";
import { SquadBuilder } from "@/components/Features";

export const metadata: Metadata = { title: "Gaming Experience — Echo Esports Gaming Cafe", description: "Gaming at Echo Esports Gaming Cafe, Bengaluru: PC gaming, PlayStation 5 and squad gaming across Basavanagudi and Shanti Nagar." };

export default function GamingPage() {
  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Gaming" kicker="The Echo experience" title="Your game. Your arena." copy="Three ways in — PC, PlayStation 5 or squad. Each with its own room, its own rhythm, its own booking path. Hardware specs are not published; the branch confirms the setup for your session." />
        </div>
      </section>

      {/* PC GAMING — full-bleed band, image first, text over dark field */}
      <section id="pc-gaming" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal><CinematicImage src="/images/real/pc-stations-blue.webp" alt="Real venue photograph: a row of PC gaming stations with blue and red lighting and headsets on stands" caption="PC Gaming" meta="Real venue photo" ratio="aspect-[16/9]" /></Reveal>
            </div>
            <div className="flex flex-col justify-end lg:col-span-4">
              <Reveal delay={100}>
                <p className="font-mono text-xs font-bold text-brass">01 — PC Gaming</p>
                <h2 className="display mt-3 text-4xl font-semibold text-bone">The ranked room.</h2>
                <p className="serif-accent mt-3 text-2xl text-brass">Rows of stations. One frequency.</p>
                <p className="mt-4 text-base leading-relaxed text-ash">High-performance PC gaming in Echo&apos;s dark-blue halls — rows of stations built for ranked grinds, squad nights and long sessions. Drop in for a casual game or grind ranked; the rooms host both.</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ash">
                  <li><span className="text-bone">Solo or squad</span> — your game, your pace</li>
                  <li><span className="text-bone">Ranked-ready rooms</span> — built for focus</li>
                  <li><span className="text-bone">Specs not published</span> — enquire to confirm the setup at your branch</li>
                </ul>
                <Link href="/booking" className="btn-solid mt-7">Book PC Gaming <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYSTATION 5 — offset asymmetric: narrow portrait image, wide text */}
      <section id="playstation-5" className="scroll-mt-24 border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:order-1 lg:pt-12">
              <Reveal>
                <p className="font-mono text-xs font-bold text-brass">02 — PlayStation 5</p>
                <h2 className="display mt-3 text-4xl font-semibold text-bone">The console den.</h2>
                <p className="serif-accent mt-3 text-2xl text-brass">Big screen. Your squad. One couch.</p>
                <p className="mt-4 text-base leading-relaxed text-ash">Console gaming on PlayStation 5 — big-screen sessions with your squad. Lounge details and game availability are confirmed by the café for your session.</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ash">
                  <li><span className="text-bone">1–4 players</span> — versus and co-op sessions</li>
                  <li><span className="text-bone">EA FC, Tekken and more</span> — enquire to confirm the title for your session</li>
                  <li><span className="text-bone">Confirm per branch</span> — lounge setups differ by branch</li>
                </ul>
                <Link href="/booking" className="btn-solid mt-7">Book PlayStation 5 <ArrowRight className="h-4 w-4" /></Link>
              </Reveal>
            </div>
            <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
              <Reveal delay={100}><CinematicImage src="/images/sup-ps5-controller.webp" alt="Black PlayStation 5 controller with lavender rim light — generated illustration" caption="PlayStation 5" meta="Generated illustration" ratio="aspect-[4/3]" /></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SQUAD GAMING — wide image band above, text below in three columns */}
      <section id="squad-gaming" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <Reveal><CinematicImage src="/images/real/players-arena.webp" alt="Real venue photograph: two players gaming on PCs in a bright arena" caption="Squad Gaming" meta="Real venue photo" ratio="aspect-[21/9]" /></Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold text-brass">03 — Squad Gaming</p>
              <h2 className="display mt-3 text-4xl font-semibold text-bone">Bring your squad.</h2>
              <p className="serif-accent mt-3 text-2xl text-brass">Side by side. Not in separate corners.</p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-ash">Group sessions with friends side by side — book together and play together. Stations sit together, so your friends play together. Larger groups mention it in the booking notes and the café confirms the setup.</p>
              <ul className="mt-5 grid gap-3 border-t border-line pt-5 text-sm text-ash sm:grid-cols-3">
                <li><span className="block font-display text-lg font-semibold uppercase text-bone">2–6 players</span>One enquiry, one row</li>
                <li><span className="block font-display text-lg font-semibold uppercase text-bone">7–8 players</span>Mention it in notes</li>
                <li><span className="block font-display text-lg font-semibold uppercase text-bone">Weekends</span>Book ahead — call first</li>
              </ul>
              <Link href="/booking" className="btn-solid mt-7">Book the squad <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* SQUAD BUILDER */}
      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <ChapterHead chapter="Squad" kicker="Squad builder" title="How many are coming?" copy="Tell Echo how many are coming and get a recommended setup — then book the squad in one enquiry." />
          <div className="mt-10"><SquadBuilder /></div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
