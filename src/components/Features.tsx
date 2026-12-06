"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, ChevronDown, MessageCircle, Users } from "lucide-react";
import { business, whatsappLink, branchById, BRANCH_STORAGE_KEY, type BranchId } from "@/config/business";

/* ---- Sticky "Book" CTA that follows scroll on mobile (not on booking pages) ---- */
export function StickyBook() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!pathname || pathname.startsWith("/booking")) return null;
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <Link href="/booking" className="flex items-center justify-center gap-2 bg-bone py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
        Book a session <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

/* ---- "How it works" — three editorial steps, big numerals, hairlines ---- */
export function HowItWorks() {
  const steps = [
    { n: "01", t: "Pick your branch & setup", d: "Basavanagudi or Shanti Nagar, PC, PS5 or squad — plus your preferred date, time and duration." },
    { n: "02", t: "Send the enquiry on WhatsApp", d: "Your details open as a prefilled WhatsApp message to the branch. Nothing is sent until you press send." },
    { n: "03", t: "The café confirms", d: "The branch confirms availability and current rates, and your player pass becomes a real session." },
  ];
  return (
    <ol className="grid gap-10 md:grid-cols-3">
      {steps.map((s) => (
        <li key={s.n} className="border-t border-line pt-5">
          <p className="font-display text-5xl font-semibold text-brass">{s.n}</p>
          <h3 className="mt-4 font-display text-xl font-semibold uppercase text-bone">{s.t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ash">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---- FAQ accordion — answers ONLY from verified facts ---- */
const FAQS = [
  { q: "How do I book a session?", a: "Choose your branch, experience, preferred date and time on the booking page, then send the enquiry on WhatsApp to the branch. The café confirms availability — a booking request is not a confirmed booking until the café replies." },
  { q: "How much does a session cost?", a: "No rates are published on the café's official website, so no prices are shown here. Enquire for current rates — the café confirms pricing per branch and per session." },
  { q: "Where are the branches, and when are they open?", a: "Basavanagudi — 4th and 5th Floor, 1, National High School Road (listed 9:00 AM – 10:00 PM). Shanti Nagar — 3rd Floor, H.R.B. Chambers, Andree Road (listed 8:30 AM – 10:30 PM). Hours differ across directories, so please confirm with the café." },
  { q: "Which games can I play?", a: "No game catalogue is published, so no list is claimed here. Tell the branch the title you want when you enquire and they confirm whether it is available for your session." },
  { q: "Can I book for a group or squad?", a: "Yes — group sessions are booked through the booking page. Up to 6 players in one enquiry; for larger groups, mention the headcount in the booking notes and the café confirms the setup." },
  { q: "Do I need an account or payment to enquire?", a: "No. No account is created and no payment is collected here. Your details go only into the WhatsApp message you choose to send." },
];
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-line">
      {FAQS.map((f, i) => (
        <div key={f.q} className="border-b border-line">
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-baseline justify-between gap-4 py-5 text-left">
            <span className="flex items-baseline gap-4"><span className="font-mono text-xs font-bold text-brass">0{i + 1}</span><span className="font-display text-lg font-semibold uppercase text-bone sm:text-xl">{f.q}</span></span>
            <ChevronDown className={`h-5 w-5 shrink-0 text-brass transition-transform ${open === i ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {open === i && <p className="pb-6 pl-8 pr-4 text-sm leading-relaxed text-ash sm:pl-10">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

/* ---- Branch comparison — two dark panels, hairline facts, "pick your arena"
   toggle that writes BRANCH_STORAGE_KEY and carries into booking. ---- */
export function BranchCompare() {
  const [picked, setPicked] = useState<BranchId>(() => {
    try { const s = localStorage.getItem(BRANCH_STORAGE_KEY); return s === "shanti-nagar" ? "shanti-nagar" : "basavanagudi"; } catch { return "basavanagudi"; }
  });
  const pick = (id: BranchId) => {
    setPicked(id);
    try { localStorage.setItem(BRANCH_STORAGE_KEY, id); } catch { /* ignore */ }
  };
  const rows: { label: string; get: (b: (typeof business.branches)[number]) => string }[] = [
    { label: "Hours", get: (b) => `${b.hours} (as listed — confirm)` },
    { label: "Phone", get: (b) => b.phoneDisplay },
    { label: "Rating", get: (b) => `${b.rating} ★ on Google (as listed)` },
    { label: "Address", get: (b) => b.address },
    { label: "Floor", get: (b) => (b.id === "basavanagudi" ? "4th and 5th Floor" : "3rd Floor") },
    { label: "Getting there", get: (b) => b.metro },
  ];
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-2">
        {business.branches.map((b, i) => (
          <article key={b.id} className={`border p-6 sm:p-8 ${picked === b.id ? "border-brass bg-coal" : "border-line bg-coal/50"}`}>
            <p className="flex items-baseline justify-between">
              <span className="font-mono text-xs font-bold text-brass">0{i + 1} — {b.label}</span>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">{b.status} · {b.rating} ★</span>
            </p>
            <h3 className="display mt-4 text-3xl font-semibold text-bone">{b.name}</h3>
            <p className="serif-accent mt-2 text-xl text-brass">{b.shortAddress}</p>
            <dl className="mt-6 border-t border-line">
              {rows.map((r) => (
                <div key={r.label} className="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ash">{r.label}</dt>
                  <dd className="text-sm leading-relaxed text-bone/85 sm:text-right">{r.get(b)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => pick(b.id)} aria-pressed={picked === b.id} className={`inline-flex items-center gap-2 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] ${picked === b.id ? "bg-brass text-ink" : "border border-lineStrong text-bone hover:border-bone"}`}>
                {picked === b.id && <Check className="h-4 w-4" />} {picked === b.id ? "Your arena" : "Pick your arena"}
              </button>
              <Link href={`/locations/${b.id}`} className="inline-flex items-center gap-2 border border-lineStrong px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-bone hover:border-bone">View branch</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <p className="text-sm text-ash">Your pick — <strong className="text-bone">{branchById(picked).name}</strong> — carries into booking.</p>
        <Link href="/booking" className="btn-solid">Book at {branchById(picked).name} <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </div>
  );
}

/* ---- Squad builder — size 2–8 -> recommended setup + booking CTA ---- */
export function SquadBuilder() {
  const [size, setSize] = useState(4);
  const [branch, setBranch] = useState<BranchId>("basavanagudi");
  const rec = size <= 2
    ? { setup: "PC row for two", detail: "Two stations side by side — a duo session, PC or PS5. The branch confirms the setup for your session." }
    : size <= 4
    ? { setup: "PS5 lounge or PC row", detail: "Four players together — a PS5 lounge session or a row of four PC stations. The branch confirms which fits your game." }
    : size <= 6
    ? { setup: "Group booking — PC row", detail: "Six players side by side in one enquiry. Mention the headcount in the booking notes and the café confirms the setup." }
    : { setup: "Group booking — mention 7–8 in notes", detail: "Seven or eight players: book as a group enquiry and mention the headcount in the notes. The café confirms whether the branch can seat everyone together." };
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ash">How many in your squad?</p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Squad size">
          {[2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button key={n} type="button" onClick={() => setSize(n)} aria-pressed={size === n} className={`grid h-12 w-12 place-items-center border font-display text-lg font-semibold transition-colors ${size === n ? "border-bone bg-bone text-ink" : "border-lineStrong bg-coal text-bone hover:border-bone"}`}>{n}</button>
          ))}
        </div>
        <p className="mt-8 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ash">Branch</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Branch">
          {business.branches.map((b) => (
            <button key={b.id} type="button" onClick={() => { setBranch(b.id); try { localStorage.setItem(BRANCH_STORAGE_KEY, b.id); } catch { /* ignore */ } }} aria-pressed={branch === b.id} className={`border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${branch === b.id ? "border-bone bg-bone text-ink" : "border-lineStrong bg-coal text-bone hover:border-bone"}`}>{b.name}</button>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-sm text-ash"><Users className="h-4 w-4 text-brass" aria-hidden="true" /> No prices here — the café confirms rates per branch and per session.</p>
      </div>
      <div className="lg:col-span-5">
        <div className="border border-line bg-coal p-6 sm:p-8">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-brass">Recommended setup — {size} players</p>
          <p className="display mt-3 text-3xl font-semibold text-bone">{rec.setup}</p>
          <p className="mt-3 text-sm leading-relaxed text-ash">{rec.detail}</p>
          <p className="mt-3 text-sm text-ash">Branch: {branchById(branch).name} · {branchById(branch).hours} (as listed — confirm)</p>
          <Link href="/booking" className="btn-solid mt-6">Book the squad <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

/* ---- "Request a title" game-request enquiry -> WhatsApp ---- */
export function GameRequestForm() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState<string>(business.gameRequestGenres[0]);
  const [branch, setBranch] = useState<BranchId>("basavanagudi");
  const [name, setName] = useState("");
  const b = branchById(branch);
  const msg = [
    "Hello Echo Esports, I would like to request a game title.",
    "",
    `Game title: ${title || "—"}`,
    `Genre: ${genre}`,
    `Branch: ${b.name} — ${b.shortAddress}`,
    `Name: ${name || "—"}`,
    "",
    "Please confirm whether this title is available for my session, and the current rates.",
  ].join("\n");
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="gr-title" className="field-label">Game title</label>
        <input id="gr-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Valorant, EA FC, Rocket League…" className="field" />
      </div>
      <div>
        <label htmlFor="gr-genre" className="field-label">Genre</label>
        <select id="gr-genre" value={genre} onChange={(e) => setGenre(e.target.value)} className="field">
          {business.gameRequestGenres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="gr-branch" className="field-label">Branch</label>
        <select id="gr-branch" value={branch} onChange={(e) => setBranch(e.target.value as BranchId)} className="field">
          {business.branches.map((x) => <option key={x.id} value={x.id}>{x.label} — {x.shortAddress}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="gr-name" className="field-label">Your name (optional)</label>
        <input id="gr-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="field" />
      </div>
      <div className="sm:col-span-2">
        <a href={whatsappLink(msg, branch)} target="_blank" rel="noopener noreferrer" className="btn-brass">
          <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
        </a>
        <p className="mt-3 text-xs leading-relaxed text-ash">No catalogue is claimed here — the café confirms whether the title is available for your session. Nothing is sent until you press send in WhatsApp.</p>
      </div>
    </div>
  );
}
