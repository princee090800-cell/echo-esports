"use client";
import { useEffect, useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Phone, Ticket } from "lucide-react";
import { business, experiences, bookingMessage, whatsappLink, branchById, BRANCH_STORAGE_KEY, type ExperienceId } from "@/config/business";

// Hours differ by branch and by directory (see VERIFICATION.md) —
// Basavanagudi is listed 9:00 AM–10:00 PM, Shanti Nagar 8:30 AM–10:30 PM.
// Start-time options are computed from the selected branch's listed hours;
// the last bookable start is one hour before closing. Preferred times only.
function timesForBranch(branch: { hoursStart: string; hoursEnd: string }): string[] {
  const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const from = Math.ceil(toMin(branch.hoursStart) / 60) * 60;
  const to = toMin(branch.hoursEnd) - 60;
  const out: string[] = [];
  for (let m = from; m <= to; m += 60) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out.length ? out : ["18:00"];
}
const DURATIONS = ["1 hour", "2 hours", "3 hours", "4 hours", "5 hours"];
const STEP_NAMES = ["Location", "Experience", "Session", "Details", "Review"];

export default function BookingFlow() {
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState<ExperienceId>("pc");
  const [branchId, setBranchId] = useState<string>("basavanagudi");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [duration, setDuration] = useState("2 hours");
  const [players, setPlayers] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Branch preference persists across the journey (locations pages set it).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(BRANCH_STORAGE_KEY);
      if (saved && business.branches.some((b) => b.id === saved)) setBranchId(saved);
    } catch { /* storage unavailable — default branch stands */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(BRANCH_STORAGE_KEY, branchId); } catch { /* ignore */ }
  }, [branchId]);

  const branch = branchById(branchId);
  const TIMES = timesForBranch(branch);
  const today = new Date().toISOString().split("T")[0];
  const expName = experiences.find((e) => e.id === experience)?.name ?? "PC Gaming";
  const branchLabel = `${branch.name} — ${branch.shortAddress}`;
  const message = useMemo(
    () => bookingMessage({ branch: branchLabel, experience: expName, date: date || "—", time, duration, players: String(players), name: name || "—" }),
    [branchLabel, expName, date, time, duration, players, name]
  );

  const canNext3 = date !== "" && time !== "";
  const canNext4 = name.trim().length >= 2;

  const chip = (active: boolean) => `border px-4 py-2.5 text-sm font-medium transition-colors ${active ? "border-bone bg-bone text-ink" : "border-lineStrong bg-coal text-bone hover:border-bone"}`;

  return (
    <div>
      {/* Stepper v3 — minimal: step count + thin brass progress bar. No pills (v2), no ticket dashes (v1).
          Steps 1–5 are the enquiry; the player pass is the outcome, not step 6. */}
      {step <= 5 ? (
        <div className="mb-8 border-b border-line pb-5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-brass">Step 0{step} / 05 — {STEP_NAMES[step - 1]}</p>
            <p className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash sm:block">{STEP_NAMES.map((s, i) => (i + 1 === step ? `[ ${s} ]` : s)).join("  ·  ")}</p>
          </div>
          <div className="mt-4 h-px w-full bg-line">
            <div className="h-px bg-brass transition-all duration-500" style={{ width: `${(step / 5) * 100}%` }} />
          </div>
        </div>
      ) : (
        <div className="mb-8 border-b border-line pb-5">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-brass">Enquiry complete — your player pass</p>
          <div className="mt-4 h-px w-full bg-brass" />
        </div>
      )}

      {step === 1 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Choose your branch</h2>
          <p className="mt-2 text-sm text-ash">Your choice carries through the whole booking. Two branches, one standard.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {business.branches.map((b, i) => (
              <button key={b.id} type="button" onClick={() => setBranchId(b.id)} aria-pressed={branchId === b.id} className={`border p-6 text-left transition-colors ${branchId === b.id ? "border-brass bg-coal" : "border-line bg-coal/50 hover:border-lineStrong"}`}>
                <span className="flex items-baseline justify-between">
                  <span className="font-mono text-xs font-bold text-brass">0{i + 1}</span>
                  {branchId === b.id && <Check className="h-5 w-5 text-brass" />}
                </span>
                <span className="display mt-3 block text-2xl font-semibold text-bone">{b.name}</span>
                <span className="serif-accent mt-1 block text-xl text-brass">{b.shortAddress}</span>
                <span className="mt-3 block text-sm leading-relaxed text-ash">{b.address}</span>
                <span className="mt-3 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ash">Hours {b.hours}{b.hoursVerified ? "" : " (as listed — confirm)"} · {b.rating} ★ on Google (as listed)</span>
                <span className="mt-2 block text-sm text-ash">{b.phoneDisplay}</span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setStep(2)} className="btn-solid mt-7">Continue →</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Choose your experience</h2>
          <p className="mt-2 text-sm text-ash">At {branch.name}. Details and availability are confirmed by the café for your session.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {experiences.map((e) => (
              <button key={e.id} type="button" onClick={() => setExperience(e.id)} aria-pressed={experience === e.id} className={`border p-6 text-left transition-colors ${experience === e.id ? "border-brass bg-coal" : "border-line bg-coal/50 hover:border-lineStrong"}`}>
                <span className="flex items-center justify-between">
                  <span className="font-display text-2xl font-semibold uppercase text-bone">{e.name}</span>
                  {experience === e.id && <Check className="h-5 w-5 text-brass" />}
                </span>
                <span className="mt-1 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-brass">{e.tagline}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ash">{e.description}</span>
                <span className="mt-2 block text-xs text-ash">{e.players}{e.note ? ` · ${e.note}` : ""}</span>
              </button>
            ))}
          </div>
          <div className="mt-7 flex gap-3">
            <button type="button" onClick={() => setStep(1)} className="btn-ghost">← Back</button>
            <button type="button" onClick={() => setStep(3)} className="btn-solid">Continue →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Session preferences</h2>
          <p className="mt-2 text-sm text-ash">Preferred times only — {branch.name} confirms availability. Listed hours: {branch.hours}{branch.hoursVerified ? "" : " (as listed — confirm)"}.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="field-label">Preferred date</label>
              <input id="date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field" />
            </div>
            <div>
              <label htmlFor="time" className="field-label">Preferred start time</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className="field">
                {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <span className="field-label" id="dur-label">Session duration</span>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="dur-label">
                {DURATIONS.map((d) => <button key={d} type="button" onClick={() => setDuration(d)} aria-pressed={duration === d} className={chip(duration === d)}>{d}</button>)}
              </div>
            </div>
            <div>
              <span className="field-label" id="pl-label">Number of players</span>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="pl-label">
                {[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" onClick={() => setPlayers(n)} aria-pressed={players === n} className={chip(players === n)}>{n}</button>)}
                <span className="self-center text-xs text-ash">More than 6? Mention it in notes.</span>
              </div>
            </div>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-medium text-red-400">{error}</p>}
          <div className="mt-7 flex gap-3">
            <button type="button" onClick={() => setStep(2)} className="btn-ghost">← Back</button>
            <button type="button" onClick={() => { if (!canNext3) { setError("Please choose a preferred date and start time."); return; } setError(""); setStep(4); }} className="btn-solid">Continue →</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Your details</h2>
          <p className="mt-2 text-sm text-ash">Only what the café needs to confirm your enquiry. No account, no payment.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">Your name *</label>
              <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Sharma" className="field" />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">Contact number (optional)</label>
              <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. 98XXX XXXXX" className="field" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="field-label">Booking notes (optional)</label>
              <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Favourite games, extra players, birthday or private event, anything the café should know…" className="field" />
            </div>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-medium text-red-400">{error}</p>}
          <div className="mt-7 flex gap-3">
            <button type="button" onClick={() => setStep(3)} className="btn-ghost">← Back</button>
            <button type="button" onClick={() => { if (!canNext4) { setError("Please enter your name so the café knows who is enquiring."); return; } setError(""); setStep(5); }} className="btn-solid">Review enquiry →</button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Review your enquiry</h2>
          <dl className="mt-6 divide-y divide-line border border-line bg-coal">
            {[["Branch", branchLabel], ["Experience", expName], ["Preferred date", date], ["Preferred time", time], ["Duration", duration], ["Players", String(players)], ["Name", name], ...(phone ? [["Contact", phone]] as [string, string][] : []), ...(notes ? [["Notes", notes]] as [string, string][] : []), ["Estimated cost", "Enquire for current rates"]].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:justify-between">
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ash">{k}</dt>
                <dd className="text-sm font-medium text-bone">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-ash">No rates are published on the café&apos;s official website, so no estimate is shown. The café confirms pricing when it replies.</p>
          <div className="mt-7 flex gap-3">
            <button type="button" onClick={() => setStep(4)} className="btn-ghost">← Back</button>
            <button type="button" onClick={() => setStep(6)} className="btn-brass">Get my player pass →</button>
          </div>
        </div>
      )}

      {step === 6 && (
        <div>
          <h2 className="display text-3xl font-semibold text-bone">Your player pass</h2>
          {/* Player pass v3 — dark arcade ticket: brass top rule, mono details,
             "BOOKING REQUEST — NOT CONFIRMED" as a stamped band. */}
          <div className="relative mt-6 overflow-hidden border border-line bg-coal">
            <div className="h-1 w-full bg-brass" aria-hidden="true" />
            <div className="flex flex-col sm:flex-row">
              <div className="flex-1 px-6 py-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-brass">Echo Esports Gaming Cafe</p>
                  <Ticket className="h-5 w-5 text-brass" aria-hidden="true" />
                </div>
                <p className="display mt-3 text-4xl font-semibold uppercase text-bone">{expName}</p>
                <p className="serif-accent mt-1 text-xl text-brass">{branchLabel}</p>
                <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Date</p><p className="font-medium text-bone">{date}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Time</p><p className="font-medium text-bone">{time}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Duration</p><p className="font-medium text-bone">{duration}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Players</p><p className="font-medium text-bone">{players}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Player</p><p className="font-medium text-bone">{name}</p></div>
                  <div><p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">Est. cost</p><p className="font-medium text-bone">Enquire</p></div>
                </div>
              </div>
              <div className="flex items-center justify-center border-t border-dashed border-lineStrong bg-ink px-6 py-5 sm:border-l sm:border-t-0">
                <p className="text-center font-display text-xl font-semibold uppercase leading-tight text-bone">Booking request<br /><span className="text-brass">— not confirmed —</span></p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ash">
            This is an enquiry, not a confirmed booking. Send it to {branch.name} on WhatsApp — the café will confirm availability and pricing. Nothing has been sent yet.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(message, branchId)} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 bg-brass px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink hover:bg-brassDeep hover:text-bone">
              <MessageCircle className="h-4 w-4" /> Send on WhatsApp
            </a>
            <a href={branch.phoneHref} className="inline-flex flex-1 items-center justify-center gap-2 border border-lineStrong px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-bone hover:border-bone">
              <Phone className="h-4 w-4" /> Call {branch.phoneDisplay}
            </a>
            <button type="button" onClick={() => { navigator.clipboard.writeText(message).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }); }} className="inline-flex flex-1 items-center justify-center gap-2 border border-lineStrong px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-bone hover:border-bone">
              <Copy className="h-4 w-4" /> {copied ? "Copied!" : "Copy summary"}
            </button>
          </div>
          <button type="button" onClick={() => { setStep(1); }} className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-ash underline underline-offset-4 hover:text-bone">Start a new enquiry</button>
        </div>
      )}
    </div>
  );
}
