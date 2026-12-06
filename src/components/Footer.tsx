import Link from "next/link";
import { Phone, MapPin, Instagram, Star } from "lucide-react";
import { business } from "@/config/business";
import { Wordmark } from "./Nav";

/* Footer redesign: giant outline ECHO wordmark, branch index as list rows,
   mono link columns. No card grid, no hex pattern. */
export default function Footer() {
  return (
    <footer className="bg-navyDeep text-warmwhite">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <p aria-hidden="true" className="hero-display select-none overflow-hidden text-center text-[clamp(3.4rem,15vw,11rem)] font-semibold leading-[0.85] text-warmwhite/10">ECHO</p>
        <p aria-hidden="true" className="hero-display echo-outline -mt-2 select-none overflow-hidden text-center text-[clamp(3.4rem,15vw,11rem)] font-semibold leading-[0.85] opacity-60">ECHO</p>

        <div className="mt-12 grid gap-10 border-t border-warmwhite/10 pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-warmwhite/70">
              Find your frequency. A gaming and esports café in Bengaluru — PC gaming, PlayStation 5, casual, competitive and group gaming, across Basavanagudi and Shanti Nagar.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-warmwhite/80">
              <Star className="h-4 w-4 fill-clay text-clay" aria-hidden="true" />
              Basavanagudi {business.ratings.basavanagudi} ★ · Shanti Nagar {business.ratings.shantiNagar} ★ on Google —{" "}
              <a href={business.googleListing} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-warmwhite">read reviews on Google</a>
            </p>
            <p className="mt-2 text-xs text-warmwhite/50">Ratings as listed; review counts vary by source, so no count is shown.</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Play</h3>
            <ul className="mt-4 space-y-2.5 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
              {[["/experiences", "Experiences"], ["/pc-gaming", "PC Gaming"], ["/console-gaming", "PlayStation 5"], ["/games", "Game Library"], ["/squad-booking", "Squad Booking"], ["/pricing", "Pricing"]].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-warmwhite/75 hover:text-warmwhite">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Echo</h3>
            <ul className="mt-4 space-y-2.5 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
              {[["/locations", "Locations"], ["/gallery", "Gallery"], ["/events", "Events"], ["/community", "Community"], ["/about", "About"], ["/contact", "Contact"], ["/privacy", "Privacy Policy"]].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-warmwhite/75 hover:text-warmwhite">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Branch index — Bengaluru</h3>
            {business.branches.map((b, i) => (
              <div key={b.id} className="mt-4 border-t border-warmwhite/10 pt-4">
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-clay">0{i + 1}</span>
                  <Link href={`/locations/${b.id}`} className="font-display text-lg font-semibold uppercase text-warmwhite hover:underline underline-offset-4">{b.name} · {b.rating} ★</Link>
                </p>
                <p className="mt-1 flex gap-2 pl-7 text-sm leading-relaxed text-warmwhite/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" /> {b.address}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 pl-7 text-sm text-warmwhite/75">
                  <a href={b.phoneHref} className="flex items-center gap-1.5 hover:text-warmwhite"><Phone className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />{b.phoneDisplay}</a>
                  <span className="text-warmwhite/60">{b.hours}{b.hoursVerified ? "" : " (as listed — confirm)"}</span>
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-warmwhite">Directions</a>
                </p>
              </div>
            ))}
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
                <Instagram className="h-3.5 w-3.5" /> {business.instagramHandle}
              </a>
              <a href={business.officialSite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
                echoesports.gg
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-warmwhite/15 pt-6 font-mono text-[0.68rem] tracking-wider text-warmwhite/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Echo Esports Gaming Cafe — Bengaluru.</span>
          <span>Find your frequency. Play. Connect. Repeat.</span>
        </div>
      </div>
    </footer>
  );
}
