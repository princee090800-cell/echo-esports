"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, MapPin } from "lucide-react";
import { business } from "@/config/business";

const links = [
  { href: "/experiences", label: "Experiences" },
  { href: "/locations", label: "Locations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/events", label: "Events" },
  { href: "/community", label: "Community" },
];

// Frequency-bars wordmark — text only. Echo's official logo is not
// redesigned here; the wordmark is a clearly temporary text mark.
// KEPT UNCHANGED in the 2026-12-06 redesign — do not modify.
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Echo Esports Gaming Cafe — home">
      <span className="flex h-9 items-end gap-[3px]" aria-hidden="true">
        {[10, 18, 26, 14, 20].map((h, i) => (
          <span key={i} className="freq-bar w-[3px] rounded-full bg-clay" style={{ height: h, animationDelay: `${i * 0.12}s` }} />
        ))}
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-semibold uppercase tracking-wide ${light ? "text-warmwhite" : "text-warmwhite"}`}>Echo</span>
        <span className={`block font-mono text-[0.58rem] uppercase tracking-[0.32em] ${light ? "text-warmwhite/70" : "text-titanium"}`}>Esports · Bengaluru</span>
      </span>
    </Link>
  );
}

// Mobile menu is rendered OUTSIDE the <header> as a fixed full-screen solid
// panel (z-90, no backdrop-blur) — lesson from MegaGamerz: a menu inside the
// header with backdrop-blur lets hero text show through.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open ]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "border-b border-navy/15 bg-cream/95 shadow-[0_2px_20px_rgba(17,24,39,0.12)]" : "border-b border-navy/10 bg-cream/80"}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="rounded-sm bg-navy px-3 py-1.5"><Wordmark /></span>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`group relative font-mono text-[0.72rem] uppercase tracking-[0.18em] ${pathname === l.href ? "text-navy" : "text-navy/60 hover:text-navy"}`}>
                {l.label}
                <span className={`absolute -bottom-1.5 left-0 h-[2px] bg-olive transition-all duration-300 ${pathname === l.href ? "w-full" : "w-0 group-hover:w-full"}`} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={business.branches[0].phoneHref} className="hidden items-center gap-1.5 font-mono text-[0.72rem] tracking-wider text-navy/60 hover:text-navy md:flex" aria-label="Call Basavanagudi">
              <Phone className="h-3.5 w-3.5" /> {business.branches[0].phoneDisplay}
            </a>
            <Link href="/booking" className="btn-pill hidden items-center gap-2 bg-olive px-5 py-2.5 font-mono text-[0.72rem] font-bold uppercase tracking-[0.18em] text-warmwhite transition-colors hover:bg-oliveDeep sm:inline-flex">
              Book a Session <span aria-hidden="true">→</span>
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-navy/25 text-navy lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[90] flex flex-col bg-navy" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between px-4 sm:px-6">
            <Wordmark light />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-warmwhite/30 text-warmwhite">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6" aria-label="Mobile">
            {[{ href: "/", label: "Home" }, ...links, { href: "/games", label: "Game Library" }, { href: "/gallery", label: "Gallery" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }].map((l, i) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="slide-in flex items-baseline gap-4 border-b border-warmwhite/10 py-3 font-display text-3xl font-semibold uppercase text-warmwhite" style={{ animationDelay: `${0.05 * i}s` }}>
                <span className="font-mono text-xs font-bold text-clay">0{i + 1}</span>{l.label}
              </Link>
            ))}
            <p className="pt-5 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-warmwhite/50">Branches</p>
            {business.branches.map((b) => (
              <Link key={b.id} href={`/locations/${b.id}`} onClick={() => setOpen(false)} className="flex items-center gap-2 py-2 font-mono text-sm uppercase tracking-[0.14em] text-warmwhite/80">
                <MapPin className="h-4 w-4 text-clay" /> {b.name} · {b.phoneDisplay}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3 px-6 pb-8">
            <Link href="/booking" onClick={() => setOpen(false)} className="btn-pill flex-1 bg-olive py-3.5 text-center font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite">Book a Session</Link>
            <a href={business.branches[0].whatsappBase} target="_blank" rel="noopener noreferrer" className="btn-pill flex flex-1 items-center justify-center gap-2 border border-warmwhite/40 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
