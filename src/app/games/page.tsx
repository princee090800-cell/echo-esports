"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { business, whatsappLink } from "@/config/business";
import { Reveal, SectionHeading } from "@/components/Shared";

export default function GamesPage() {
  const [genre, setGenre] = useState("All");
  const [game, setGame] = useState("");
  const [branchId, setBranchId] = useState("basavanagudi");

  const genres = ["All", ...business.gameRequestGenres];

  return (
    <>
      <section className="bg-cream pb-16 pt-28 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Game library" title="What do you want to play?" copy="No catalogue is claimed here. The café's official website publishes no game list, and wall posters in venue photos are not a catalogue — so every title is confirmed by enquiry, never assumed." />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-sm border border-navy/15 bg-warmwhite p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold uppercase text-navy">Game availability enquiry</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">
              Tell the café which title you want to play and at which branch. They will confirm whether it is available for your session — this site never assumes a catalogue, and it never lists a game as installed until the café says so.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="game-title" className="mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/60">Game title</label>
                <input id="game-title" type="text" value={game} onChange={(e) => setGame(e.target.value)} placeholder="e.g. Valorant, EA Sports FC, Fortnite…" className="w-full rounded-sm border border-navy/25 bg-warmwhite px-3.5 py-3 text-sm text-navy outline-none focus:border-navy" />
              </div>
              <div>
                <label htmlFor="game-branch" className="mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/60">Branch</label>
                <select id="game-branch" value={branchId} onChange={(e) => setBranchId(e.target.value)} className="w-full rounded-sm border border-navy/25 bg-warmwhite px-3.5 py-3 text-sm text-navy outline-none focus:border-navy">
                  {business.branches.map((b) => <option key={b.id} value={b.id}>{b.label} — {b.shortAddress}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-5">
              <span className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/60">Or pick a genre to ask about</span>
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button key={g} type="button" onClick={() => setGenre(g)} aria-pressed={genre === g} className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.14em] ${genre === g ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>{g}</button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(`Hello Echo Esports, is the game "${game || "[game title]"}"${genre !== "All" ? ` (${genre})` : ""} available to play at your ${business.branches.find((b) => b.id === branchId)?.name ?? "Basavanagudi"} branch? Please let me know.`, branchId)} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-olive px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-oliveDeep"><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</a>
              <Link href="/booking" className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-warmwhite hover:bg-olive">Book a Session <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-navy/55">Genres above are request categories, not installed titles. Google reviewers note the café has &ldquo;all the latest consoles with all the latest games&rdquo; — the branch confirms the specific title for your session.</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["PC Gaming", "Ask about the title, the branch confirms it — then book a PC session."],
              ["PlayStation 5", "Console titles live on the big screen. Confirm the game, then book a session."],
              ["Group & Party", "Group and party titles span PC and console — the branch will point you to the right setup."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-sm border border-navy/15 bg-warmwhite p-6">
                <h2 className="font-display text-2xl font-semibold uppercase text-navy">{t}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
