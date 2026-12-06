"use client";
import { useState } from "react";
import Image from "next/image";
import { business } from "@/config/business";

/* Setup strip — REDESIGN: the old 7-stage showcase with SVG annotation lines
   is gone. Now a horizontal scroll strip of plates + a selected note.
   No hardware specifications are claimed anywhere — Echo does not publish
   specs, and third-party directory claims are not used as facts. */
const steps = [
  { n: "01", name: "The Complete Setup", img: "/images/real/echo-hall.webp", alt: "Real venue photograph: Echo's dark-blue PC hall with rows of stations", note: "The full hall, ready when you sit down — rows of stations in Echo's midnight-blue rooms. Setup details are confirmed by the café for your session.", real: true },
  { n: "02", name: "The Stations", img: "/images/real/pc-stations-blue.webp", alt: "Real venue photograph: a row of PC gaming stations with headsets and keyboards", note: "Stations side by side, so your squad plays together. Hardware specs are not published — enquire to confirm the setup at your branch.", real: true },
  { n: "03", name: "In the Zone", img: "/images/real/player-red-room.webp", alt: "Real venue photograph: a young player focused on a PC game in a red-lit room", note: "Rooms built for focus — casual drop-ins and ranked grinds alike. The café confirms game availability for your session.", real: true },
  { n: "04", name: "The Keyboard", img: "/images/sup-keyboard-macro.webp", alt: "Macro photograph of a mechanical gaming keyboard with violet backlight", note: "Mechanical keyboards at every station — part of the maintained setup players keep coming back for.", real: false },
  { n: "05", name: "The Gaming Mouse", img: "/images/sup-mouse-macro.webp", alt: "Macro photograph of a black gaming mouse with lavender accent light", note: "Responsive, comfortable mice — built for long sessions, not just first impressions.", real: false },
  { n: "06", name: "The Headset", img: "/images/sup-headset-macro.webp", alt: "Macro photograph of a gaming headset with lavender rim light", note: "Headsets for focused play — hear the game, not the room.", real: false },
  { n: "07", name: "The Arena", img: "/images/sup-arena-crowd.webp", alt: "Esports arena crowd watching a big screen under violet stage light — generated illustration", note: "Everything together: the hall, the stations, the squad. This arena image is a generated illustration — the venue photographs above are the real Echo rooms.", real: false },
];

export default function HardwareShowcase() {
  const [active, setActive] = useState(0);
  const s = steps[active];
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-t border-navy/20 pt-5">
        <p className="eyebrow text-olive">Signature setup</p>
        <p className="font-mono text-sm font-bold text-navy/40">{s.n} / 07</p>
      </div>
      <h3 className="display mt-5 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">Performance meets play.</h3>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-navy/70">Every station, piece by piece. {business.hardwareNote} No frame-rate benchmarks are claimed.</p>
      <div className="hstrip mt-8 flex snap-x gap-5 overflow-x-auto pb-2">
        {steps.map((st, i) => (
          <button key={st.n} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`w-[78vw] shrink-0 snap-start text-left sm:w-[340px] ${active === i ? "" : "opacity-70 hover:opacity-100"}`}>
            <Image src={st.img} alt={st.alt} width={680} height={510} className={`aspect-[4/3] w-full object-cover ${active === i ? "outline outline-2 outline-olive outline-offset-2" : ""}`} sizes="340px" />
            <span className="mt-2 flex items-baseline justify-between gap-2 border-t border-navy/15 pt-2">
              <span className="font-display text-base font-semibold uppercase text-navy"><span className="mr-2 font-mono text-xs font-bold text-olive">{st.n}</span>{st.name}</span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-navy/50">{st.real ? "Real photo" : "Generated"}</span>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-2xl border-l-2 border-olive pl-4 text-sm leading-relaxed text-navy/70">{s.note}</p>
    </div>
  );
}
