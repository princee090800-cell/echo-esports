"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { reportedGames, gameTileVisuals, type GameStatus } from "@/data/games";
import { Reveal, FinalCta, PageHead } from "@/components/Shared";
import { GameRequestForm } from "@/components/Features";

type Filter = "All" | "PC" | "PlayStation 5" | "Multiplayer";

function statusLabel(s: GameStatus) {
  return s === "reported" ? "Reported — enquire to confirm" : "Unconfirmed — enquire";
}

export default function GamesPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const games = useMemo(() => {
    if (filter === "All") return reportedGames;
    if (filter === "PC") return reportedGames.filter((g) => g.platform.includes("PC"));
    if (filter === "PlayStation 5") return reportedGames.filter((g) => g.platform.includes("PlayStation"));
    return reportedGames.filter((g) => g.players.toLowerCase().includes("squad") || g.players.toLowerCase().includes("5v5") || g.players.toLowerCase().includes("versus"));
  }, [filter]);

  return (
    <>
      <section className="pb-16 pt-28 lg:pt-36">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-10">
          <PageHead chapter="Games" kicker="Games library" title="What do you want to play?" copy="No catalogue is claimed here. Every title below is reported by a third-party directory — not confirmed by the café — so each one is enquiry-only until the branch confirms it for your session. No official game artwork is used: tiles use typographic type and generated abstract illustrations." />
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter games">
            {(["All", "PC", "PlayStation 5", "Multiplayer"] as Filter[]).map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${filter === f ? "border-bone bg-bone text-ink" : "border-lineStrong text-bone hover:border-bone"}`}>{f}</button>
            ))}
          </div>
          <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => (
              <article key={g.title} className="group relative overflow-hidden bg-ink">
                <div className="relative h-44 overflow-hidden">
                  <Image src={gameTileVisuals[g.genre] ?? "/images/sup-frequency.webp"} alt={`${g.genre} — abstract generated illustration, not official game artwork`} fill className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <span className={`absolute left-4 top-4 border px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.18em] ${g.status === "reported" ? "border-bone/40 bg-ink/70 text-bone" : "border-brass bg-brass/90 text-ink"}`}>{statusLabel(g.status)}</span>
                  {g.briefPick && <span className="absolute right-4 top-4 bg-bone px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ink">Brief pick</span>}
                </div>
                <div className="px-5 py-5">
                  <h2 className="display text-2xl font-semibold text-bone">{g.title}</h2>
                  <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">{g.genre} · {g.platform} · {g.players}</p>
                  <p className="mt-2 text-xs leading-relaxed text-ash2">{g.source}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-2xl border-l-2 border-brass pl-4 text-sm leading-relaxed text-ash">
            Screen content in venue photographs is not a catalogue. A title is only confirmed when the branch says so. Tekken 8 is listed as unconfirmed — GamingNation&apos;s India list mentions generic &ldquo;Tekken&rdquo; PS5 cabinets only, and Tekken 8 itself is unverified.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-coal">
        <div className="mx-auto max-w-wide px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-brass">Request a title</p>
              <h2 className="display mt-4 text-3xl font-semibold text-bone">Ask for your game.</h2>
              <p className="mt-3 text-base leading-relaxed text-ash">Pick a genre, name the title, choose your branch — your request opens as a WhatsApp message to the branch. Nothing is sent until you press send.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {business.gameRequestGenres.map((g) => (
                  <span key={g} className="border border-lineStrong px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] text-bone">{g}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7"><Reveal><GameRequestForm /></Reveal></div>
          </div>
          <p className="mt-10 text-sm text-ash">Prefer to book first and ask later? <Link href="/booking" className="font-medium text-bone underline underline-offset-4">Book a session <ArrowRight className="inline h-4 w-4" /></Link> and mention the game in the booking notes.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
