"use client";
import { useState } from "react";
import Image from "next/image";
import { business } from "@/config/business";

// 7 stages. No hardware specifications are claimed anywhere — Echo does not
// publish specs, and third-party directory claims are not used as facts.
// Images are real venue photos and generated supplementals, labelled honestly.
const steps = [
  { n: "01", name: "The Complete Setup", img: "/images/real/echo-hall.webp", alt: "Real venue photograph: Echo's dark-blue PC hall with rows of stations", note: "The full hall, ready when you sit down — rows of stations in Echo's midnight-blue rooms. Setup details are confirmed by the café for your session." },
  { n: "02", name: "The Stations", img: "/images/real/pc-stations-blue.webp", alt: "Real venue photograph: a row of PC gaming stations with headsets and keyboards", note: "Stations side by side, so your squad plays together. Hardware specs are not published — enquire to confirm the setup at your branch." },
  { n: "03", name: "In the Zone", img: "/images/real/player-red-room.webp", alt: "Real venue photograph: a young player focused on a PC game in a red-lit room", note: "Rooms built for focus — casual drop-ins and ranked grinds alike. The café confirms game availability for your session." },
  { n: "04", name: "The Keyboard", img: "/images/sup-keyboard-macro.webp", alt: "Macro photograph of a mechanical gaming keyboard with violet backlight", note: "Mechanical keyboards at every station — part of the maintained setup players keep coming back for." },
  { n: "05", name: "The Gaming Mouse", img: "/images/sup-mouse-macro.webp", alt: "Macro photograph of a black gaming mouse with lavender accent light", note: "Responsive, comfortable mice — built for long sessions, not just first impressions." },
  { n: "06", name: "The Headset", img: "/images/sup-headset-macro.webp", alt: "Macro photograph of a gaming headset with lavender rim light", note: "Headsets for focused play — hear the game, not the room." },
  { n: "07", name: "The Arena", img: "/images/sup-arena-crowd.webp", alt: "Esports arena crowd watching a big screen under violet stage light — generated illustration", note: "Everything together: the hall, the stations, the squad. This arena image is a generated illustration — the venue photographs above are the real Echo rooms." },
];

export default function HardwareShowcase() {
  const [active, setActive] = useState(0);
  const s = steps[active];
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="relative lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-navy/15 bg-navy">
          <Image key={s.img} src={s.img} alt={s.alt} fill className="object-cover fade-up" sizes="(max-width: 1024px) 100vw, 58vw" />
          <span className="absolute left-4 top-4 rounded-sm bg-signature px-3 py-1.5 font-mono text-[0.65rem] font-bold tracking-[0.24em] text-warmwhite">{s.n} / 07</span>
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 800 600" fill="none" aria-hidden="true">
            <path className="draw-line" d="M40 60 H180 M40 60 V140" stroke="#F4F2F8" strokeWidth="1.5" />
            <circle cx="40" cy="60" r="4" fill="#A69AC6" />
          </svg>
        </div>
        <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Hardware stages">
          {steps.map((st, i) => (
            <button key={st.n} type="button" role="tab" aria-selected={active === i} aria-label={st.name} onClick={() => setActive(i)} className={`h-1.5 flex-1 rounded-full transition-colors ${active === i ? "bg-signature" : "bg-navy/15 hover:bg-navy/30"}`} />
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-1">
          {steps.map((st, i) => (
            <button key={st.n} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`flex items-baseline gap-4 border-b border-navy/10 px-2 py-3.5 text-left transition-colors ${active === i ? "bg-cream" : "hover:bg-cream/60"}`}>
              <span className={`font-mono text-xs font-bold ${active === i ? "text-olive" : "text-navy/40"}`}>{st.n}</span>
              <span className={`font-display text-2xl font-semibold uppercase leading-none ${active === i ? "text-navy" : "text-navy/55"}`}>{st.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-navy/70">{s.note}</p>
        <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/50">
          {business.hardwareNote} No frame-rate benchmarks are claimed.
        </p>
      </div>
    </div>
  );
}
