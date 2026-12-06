"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, ChevronDown, MessageCircle, Users } from "lucide-react";
import { business, experiences, whatsappLink, branchById, BRANCH_STORAGE_KEY, type BranchId } from "@/config/business";

/* ---- 4. Interactive hero frequency-wave canvas (mouse-reactive, reduced-motion off) ---- */
export function FrequencyWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: 0 });
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    canvas.addEventListener("pointermove", onMove);
    const draw = () => {
      t += 0.012;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const lines = 5;
      for (let l = 0; l < lines; l++) {
        const base = h * (0.2 + (l * 0.15));
        const amp = 14 + l * 7;
        const col = l === 2 ? "rgba(68,51,107,0.75)" : l % 2 === 0 ? "rgba(166,154,198,0.55)" : "rgba(98,122,158,0.45)";
        ctx.beginPath();
        ctx.strokeStyle = col;
        ctx.lineWidth = l === 2 ? 2.5 : 1.5;
        for (let x = 0; x <= w; x += 6) {
          const dx = x - mouse.current.x;
          const bump = mouse.current.x > -100 ? Math.exp(-(dx * dx) / 9000) * 46 : 0;
          const y = base + Math.sin(x * 0.012 + t + l * 0.9) * amp + Math.sin(x * 0.03 - t * 1.6) * 6 + bump * Math.sin(t * 3 + l);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); canvas.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/* ---- 7. Marquee ticker ---- */
export function Marquee() {
  const line = "FIND YOUR FREQUENCY \u2022 YOUR GAME. YOUR SQUAD. YOUR ARENA \u2022 BASAVANAGUDI \u2022 SHANTI NAGAR \u2022 ";
  return (
    <div className="overflow-hidden border-y border-navy/15 bg-navy py-3" aria-hidden="true">
      <div className="marquee-track flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <span key={k} className="font-mono text-[0.72rem] font-bold uppercase tracking-[0.3em] text-clay">{line.repeat(3)}</span>
        ))}
      </div>
    </div>
  );
}

/* ---- 8. Sticky "Book" CTA that follows scroll on mobile (not on booking pages) ---- */
export function StickyBook() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!pathname || pathname.startsWith("/booking") || pathname.startsWith("/squad-booking")) return null;
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <Link href="/booking" className="btn-pill flex items-center justify-center gap-2 bg-olive py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite shadow-[0_8px_30px_rgba(17,24,39,0.35)]">
        Book a session <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

/* ---- 5. "How it works" 3-step booking timeline ---- */
export function HowItWorks() {
  const steps = [
    { n: "01", t: "Pick your branch & setup", d: "Basavanagudi or Shanti Nagar, PC, PS5 or squad — plus your preferred date, time and duration." },
    { n: "02", t: "Send the enquiry on WhatsApp", d: "Your details open as a prefilled WhatsApp message to the branch. Nothing is sent until you press send." },
    { n: "03", t: "The café confirms", d: "The branch confirms availability and current rates, and your player pass becomes a real session." },
  ];
  return (
    <ol className="relative grid gap-8 md:grid-cols-3">
      <span className="absolute left-0 right-0 top-5 hidden border-t border-navy/20 md:block" aria-hidden="true" />
      {steps.map((s) => (
        <li key={s.n} className="relative">
          <span className="relative z-10 inline-grid h-10 w-10 place-items-center rounded-full bg-olive font-mono text-xs font-bold text-warmwhite">{s.n}</span>
          <h3 className="mt-4 font-display text-xl font-semibold uppercase text-navy">{s.t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy/65">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---- 5. FAQ accordion — answers ONLY from verified facts ---- */
const FAQS = [
  { q: "How do I book a session?", a: "Choose your branch, experience, preferred date and time on the booking page, then send the enquiry on WhatsApp to the branch. The café confirms availability — a booking request is not a confirmed booking until the café replies." },
  { q: "How much does a session cost?", a: "No rates are published on the café's official website, so no prices are shown here. Enquire for current rates — the café confirms pricing per branch and per session." },
  { q: "Where are the branches, and when are they open?", a: "Basavanagudi — 4th and 5th Floor, 1, National High School Road (listed 9:00 AM – 10:00 PM). Shanti Nagar — 3rd Floor, H.R.B. Chambers, Andree Road (listed 8:30 AM – 10:30 PM). Hours differ across directories, so please confirm with the café." },
  { q: "Which games can I play?", a: "No game catalogue is published, so no list is claimed here. Tell the branch the title you want when you enquire and they confirm whether it is available for your session." },
  { q: "Can I book for a group or squad?", a: "Yes — group sessions are booked through squad booking. Up to 6 players in one enquiry; for larger groups, mention the headcount in the booking notes and the café confirms the setup." },
  { q: "Do I need an account or payment to enquire?", a: "No. No account is created and no payment is collected here. Your details go only into the WhatsApp message you choose to send." },
];
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-navy/15">
      {FAQS.map((f, i) => (
        <div key={f.q} className="border-b border-navy/15">
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-baseline justify-between gap-4 py-5 text-left">
            <span className="flex items-baseline gap-4"><span className="font-mono text-xs font-bold text-olive">0{i + 1}</span><span className="font-display text-lg font-semibold uppercase text-navy sm:text-xl">{f.q}</span></span>
            <ChevronDown className={`h-5 w-5 shrink-0 text-olive transition-transform ${open === i ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
          {open === i && <p className="pb-6 pl-8 pr-4 text-sm leading-relaxed text-navy/70 sm:pl-10">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

/* ---- Framed editorial plate: offset frame + caption rail with mono metadata ---- */
export function EditorialPlate({ src, alt, caption, meta, ratio = "aspect-[4/3]" }: { src: string; alt: string; caption: string; meta: string; ratio?: string }) {
  return (
    <figure>
      <div className="plate-frame mr-3 mb-3">
        <Image src={src} alt={alt} width={1200} height={900} className={`${ratio} w-full object-cover`} sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-navy/15 pt-2">
        <span className="font-display text-base font-semibold uppercase text-navy">{caption}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-navy/50">{meta}</span>
      </figcaption>
    </figure>
  );
}

/* ---- 1. "Find your frequency" matcher ---- */
const VIBES = ["Casual", "Competitive", "Squad"] as const;
const STYLES = ["PC", "PS5", "Group"] as const;
export function FrequencyMatcher() {
  const [vibe, setVibe] = useState<(typeof VIBES)[number]>("Casual");
  const [style, setStyle] = useState<(typeof STYLES)[number]>("PC");
  const [branch, setBranch] = useState<BranchId>("basavanagudi");
  const expId = style === "PS5" ? "ps5" : style === "Group" ? "group" : vibe === "Competitive" ? "competitive" : vibe === "Squad" ? "group" : "pc";
  const exp = experiences.find((e) => e.id === expId) ?? experiences[0];
  const b = branchById(branch);
  const pick = (label: string, opts: readonly string[], val: string, set: (v: never) => void) => (
    <div>
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={label}>
        {opts.map((o) => (
          <button key={o} type="button" onClick={() => set(o as never)} aria-pressed={val === o} className={`btn-pill border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] transition-colors ${val === o ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>{o}</button>
        ))}
      </div>
    </div>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        {pick("01 — Your vibe", VIBES, vibe, setVibe as never)}
        {pick("02 — Your game style", STYLES, style, setStyle as never)}
        {pick("03 — Your branch", business.branches.map((x) => x.name) as unknown as readonly string[], b.name, ((name: string) => setBranch(business.branches.find((x) => x.name === name)?.id as BranchId ?? "basavanagudi")) as never)}
        <p className="text-xs text-navy/50">Three quick picks, no account, nothing stored. Your match is a suggestion — the branch confirms availability.</p>
      </div>
      <div className="lg:col-span-5">
        <div className="border-l-2 border-olive bg-warmwhite p-6">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Your frequency</p>
          <p className="display mt-3 text-3xl font-semibold text-navy">{exp.name}</p>
          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-navy/55">{exp.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-navy/70">{exp.description}</p>
          <p className="mt-4 text-sm text-navy"><span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-navy/55">Branch — </span>{b.name} · {b.rating} ★ on Google (as listed) · {b.hours} (as listed — confirm)</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/booking" className="btn-pill inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book this match <ArrowRight className="h-4 w-4" /></Link>
            <Link href={exp.href} className="btn-pill inline-flex items-center gap-2 border border-navy/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy hover:bg-cream">Explore {exp.name}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 2. Branch comparison with "pick your arena" toggle into booking ---- */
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
  ];
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-t border-navy/15 text-left">
          <thead>
            <tr className="border-b border-navy/15">
              <th className="py-4 pr-4 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">Compare</th>
              {business.branches.map((b, i) => (
                <th key={b.id} className="py-4 pr-4">
                  <span className="font-mono text-xs font-bold text-olive">0{i + 1}</span>
                  <span className="display block text-2xl font-semibold text-navy">{b.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-navy/10 align-top">
                <th className="py-4 pr-4 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">{r.label}</th>
                {business.branches.map((b) => (
                  <td key={b.id} className="py-4 pr-4 text-sm leading-relaxed text-navy/75">{r.get(b)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="py-5 pr-4" />
              {business.branches.map((b) => (
                <td key={b.id} className="py-5 pr-4">
                  <button type="button" onClick={() => pick(b.id)} aria-pressed={picked === b.id} className={`btn-pill inline-flex items-center gap-2 px-5 py-3 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] ${picked === b.id ? "bg-olive text-warmwhite" : "border border-navy/30 text-navy hover:border-navy"}`}>
                    {picked === b.id && <Check className="h-4 w-4" />} {picked === b.id ? "Your arena" : "Pick your arena"}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-navy/65">Your pick — <strong className="text-navy">{branchById(picked).name}</strong> — carries into booking.</p>
        <Link href="/booking" className="btn-pill inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book at {branchById(picked).name} <ArrowRight className="h-4 w-4" /></Link>
        <Link href={`/locations/${picked}`} className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-navy underline underline-offset-4">View branch</Link>
      </div>
    </div>
  );
}

/* ---- 3. Squad builder: size 2–8 -> recommended setup + squad booking CTA ---- */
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
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">How many in your squad?</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Squad size">
          {[2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button key={n} type="button" onClick={() => setSize(n)} aria-pressed={size === n} className={`grid h-12 w-12 place-items-center rounded-full border font-display text-lg font-semibold transition-colors ${size === n ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>{n}</button>
          ))}
        </div>
        <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/55">Branch</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Branch">
          {business.branches.map((b) => (
            <button key={b.id} type="button" onClick={() => { setBranch(b.id); try { localStorage.setItem(BRANCH_STORAGE_KEY, b.id); } catch { /* ignore */ } }} aria-pressed={branch === b.id} className={`btn-pill border px-4 py-2.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] ${branch === b.id ? "border-navy bg-navy text-warmwhite" : "border-navy/25 bg-warmwhite text-navy hover:border-navy"}`}>{b.name}</button>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-navy/60"><Users className="h-4 w-4 text-olive" aria-hidden="true" /> No prices here — the café confirms rates per branch and per session.</p>
      </div>
      <div className="lg:col-span-5">
        <div className="border-l-2 border-olive bg-warmwhite p-6">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-olive">Recommended setup — {size} players</p>
          <p className="display mt-3 text-3xl font-semibold text-navy">{rec.setup}</p>
          <p className="mt-3 text-sm leading-relaxed text-navy/70">{rec.detail}</p>
          <p className="mt-3 text-sm text-navy/65">Branch: {branchById(branch).name} · {branchById(branch).hours} (as listed — confirm)</p>
          <Link href="/squad-booking" className="btn-pill mt-6 inline-flex items-center gap-2 bg-navy px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-olive">Book the squad <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

/* ---- 6. "Request a title" game-request enquiry -> WhatsApp ---- */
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
  const field = "w-full rounded-full border border-navy/25 bg-warmwhite px-4 py-3 text-sm text-navy outline-none focus:border-navy";
  const label = "mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.22em] text-navy/60";
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="gr-title" className={label}>Game title</label>
        <input id="gr-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Valorant, EA FC, Rocket League…" className={field} />
      </div>
      <div>
        <label htmlFor="gr-genre" className={label}>Genre</label>
        <select id="gr-genre" value={genre} onChange={(e) => setGenre(e.target.value)} className={field}>
          {business.gameRequestGenres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="gr-branch" className={label}>Branch</label>
        <select id="gr-branch" value={branch} onChange={(e) => setBranch(e.target.value as BranchId)} className={field}>
          {business.branches.map((x) => <option key={x.id} value={x.id}>{x.label} — {x.shortAddress}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="gr-name" className={label}>Your name (optional)</label>
        <input id="gr-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />
      </div>
      <div className="sm:col-span-2">
        <a href={whatsappLink(msg, branch)} target="_blank" rel="noopener noreferrer" className="btn-pill inline-flex items-center gap-2 bg-olive px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-warmwhite hover:bg-oliveDeep">
          <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
        </a>
        <p className="mt-3 text-xs leading-relaxed text-navy/55">No catalogue is claimed here — the café confirms whether the title is available for your session. Nothing is sent until you press send in WhatsApp.</p>
      </div>
    </div>
  );
}
