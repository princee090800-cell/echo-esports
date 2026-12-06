import Link from "next/link";
import { Phone, MapPin, Instagram, Star, MessageCircle } from "lucide-react";
import { business } from "@/config/business";
import { Wordmark } from "./Nav";

export default function Footer() {
  return (
    <footer className="bg-navyDeep text-warmwhite">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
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
          <div className="md:col-span-3">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["/experiences", "Experiences"], ["/pc-gaming", "PC Gaming"], ["/console-gaming", "PlayStation 5"],
                ["/games", "Game Library"], ["/squad-booking", "Squad Booking"],
                ["/pricing", "Pricing"], ["/locations", "Locations"], ["/gallery", "Gallery"],
                ["/events", "Events"], ["/community", "Community"], ["/about", "About"], ["/privacy", "Privacy Policy"],
              ].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-warmwhite/75 hover:text-warmwhite">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-warmwhite/50">Branches — Bengaluru</h3>
            {business.branches.map((b) => (
              <div key={b.id} className="mt-4 border-t border-warmwhite/10 pt-4 first:border-t-0 first:pt-0">
                <p className="font-display text-lg font-semibold uppercase text-warmwhite">{b.label} · {b.rating} ★</p>
                <p className="mt-1 flex gap-2 text-sm leading-relaxed text-warmwhite/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" /> {b.address}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-warmwhite/75">
                  <a href={b.phoneHref} className="flex items-center gap-1.5 hover:text-warmwhite"><Phone className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />{b.phoneDisplay}</a>
                  <span className="text-warmwhite/60">{b.hours}{b.hoursVerified ? "" : " (as listed — confirm)"}</span>
                  <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-warmwhite">Directions</a>
                </p>
              </div>
            ))}
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
                <Instagram className="h-3.5 w-3.5" /> {business.instagramHandle}
              </a>
              <a href={business.officialSite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-warmwhite/30 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] hover:bg-warmwhite/10">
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
