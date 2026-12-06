import type { Metadata } from "next";
import { business } from "@/config/business";
import { PageHead } from "@/components/Shared";

export const metadata: Metadata = { title: "Privacy Policy — Echo Esports Gaming Cafe", description: "Privacy policy for the Echo Esports Gaming Cafe website: what booking enquiry information is collected and how it is used." };

export default function PrivacyPage() {
  const sections = [
    { t: "What we collect", d: "When you make a booking enquiry on this website, you provide only what you type into the form: your name, an optional contact number, your preferred session details (branch, experience, date, time, duration, number of players) and any notes you add. No account is created and no payment information is collected." },
    { t: "How enquiries are sent", d: `This website does not store your enquiry on a server. When you choose “Send on WhatsApp”, your browser opens WhatsApp with a prefilled message addressed to the branch you selected — Basavanagudi (${business.branches[0].phoneDisplay}) or Shanti Nagar (${business.branches[1].phoneDisplay}). Nothing is sent until you press send in WhatsApp. If you choose to call instead, your phone dials the branch directly. Your branch choice is remembered only in your own browser (local storage) so the booking journey stays on the same branch.` },
    { t: "What we do not do", d: "We do not run analytics that identify you, we do not sell or share enquiry details with third parties, and we do not collect payment information. Links to Google Maps, Google reviews and Instagram take you to those services, which have their own privacy policies." },
    { t: "Questions", d: `For any question about your enquiry or your information, contact the café directly — Basavanagudi at ${business.branches[0].phoneDisplay} or Shanti Nagar at ${business.branches[1].phoneDisplay}.` },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <PageHead index="P" label="Privacy policy" title="Your information, handled simply." copy="Last updated: December 2026." />
      <div className="mt-10 max-w-3xl border-t border-navy/15">
        {sections.map((s, i) => (
          <section key={s.t} className="flex gap-4 border-b border-navy/10 py-6">
            <span className="font-mono text-sm font-bold text-olive">0{i + 1}</span>
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase text-navy">{s.t}</h2>
              <p className="mt-2 text-base leading-relaxed text-navy/75">{s.d}</p>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
