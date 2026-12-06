import Link from "next/link";
import { Phone, MapPin, Instagram, Star } from "lucide-react";
import { business } from "@/config/business";
import { Wordmark } from "./Nav";

/* Footer v3 — dark editorial: one solid ECHO word, hairline columns,
   branch index. No stacked outline echoes (v2), no hex pattern (v1). */
export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-bone">
      <div className="mx-auto max-w-wide px-4 pb-8 pt-16 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p aria-hidden="true" className="hero-display select-none text-[clamp(3.4rem,13vw,10rem)] font-semibold leading-[0.85] text-bone">ECHO</p>
          <p className="serif-accent max-w-xs pb-2 text-2xl leading-snug text-brass">Find your frequency.</p>
        </div>

        <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
              Your game. Your arena. A gaming and esports café in Bengaluru — PC gaming, PlayStation 5, casual, competitive and group gaming, across Basavanagudi and Shanti Nagar.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-bone/80">
              <Star className="h-4 w-4 fill-brass text-brass" aria-hidden="true" />
              Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google —{" "}
              <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-bone">read reviews on Google</a>
            </p>
            <p className="mt-2 text-xs text-ash2">Ratings as listed; review counts vary by source, so no count is shown.</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ash">Play</h3>
            <ul className="mt-4 space-y-2.5 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
              {[["/gaming", "Gaming"], ["/games", "Game Library"], ["/pricing", "Pricing"], ["/events", "Events"], ["/gallery", "Gallery"]].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-bone/75 hover:text-bone">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ash">Echo</h3>
            <ul className="mt-4 space-y-2.5 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
              {[["/locations", "Locations"], ["/about", "About"], ["/booking", "Book a Session"], ["/contact", "Contact"], ["/privacy", "Privacy Policy"]].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-bone/75 hover:text-bone">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ash">Branches — Bengaluru</h3>
            {business.branches.map((b, i) => (
              <div key={b.id} className="mt-4 border-t border-line pt-4">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-brass">0{i + 1}</span>
                  <Link href={`/locations/${b.id}`} className="font-display text-lg font-semibold uppercase text-bone hover:underline underline-offset-4">{b.name} · {b.rating} ★</Link>
                </p>
                <p className="mt-1 flex gap-2 pl-7 text-sm leading-relaxed text-ash">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" /> {b.address}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 pl-7 text-sm text-ash">
                  <a href={b.phoneHref} className="flex items-center gap-1.5 hover:text-bone"><Phone className="h-4 w-4 shrink-0 text-brass" aria-hidden="true" />{b.phoneDisplay}</a>
                  <span>{b.hours}{b.hoursVerified ? "" : " (as listed — confirm)"}</span>
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-bone">Directions</a>
                </p>
              </div>
            ))}
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-lineStrong px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-bone/5">
                <Instagram className="h-3.5 w-3.5" /> {business.instagramHandle}
              </a>
              <a href={business.officialSite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-lineStrong px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-bone/5">
                echoesports.gg
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[0.68rem] tracking-wider text-ash2 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Echo Esports Gaming Cafe — Bengaluru.</span>
          <span>Your game. Your arena. Play. Connect. Repeat.</span>
        </div>
      </div>
    </footer>
  );
}
