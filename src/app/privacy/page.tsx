import type { Metadata } from "next";
import { business } from "@/config/business";
import { SectionHeading } from "@/components/Shared";

export const metadata: Metadata = { title: "Privacy Policy — Echo Esports Gaming Cafe", description: "Privacy policy for the Echo Esports Gaming Cafe website: what booking enquiry information is collected and how it is used." };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <SectionHeading eyebrow="Privacy policy" title="Your information, handled simply." copy="Last updated: December 2026." />
      <div className="mt-10 space-y-8 text-base leading-relaxed text-navy/75">
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">What we collect</h2>
          <p className="mt-2">When you make a booking enquiry on this website, you provide only what you type into the form: your name, an optional contact number, your preferred session details (branch, experience, date, time, duration, number of players) and any notes you add. No account is created and no payment information is collected.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">How enquiries are sent</h2>
          <p className="mt-2">This website does not store your enquiry on a server. When you choose &ldquo;Send on WhatsApp&rdquo;, your browser opens WhatsApp with a prefilled message addressed to the branch you selected — Basavanagudi ({business.branches[0].phoneDisplay}) or Shanti Nagar ({business.branches[1].phoneDisplay}). Nothing is sent until you press send in WhatsApp. If you choose to call instead, your phone dials the branch directly. Your branch choice is remembered only in your own browser (local storage) so the booking journey stays on the same branch.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">What we do not do</h2>
          <p className="mt-2">We do not run analytics that identify you, we do not sell or share enquiry details with third parties, and we do not collect payment information. Links to Google Maps, Google reviews and Instagram take you to those services, which have their own privacy policies.</p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-navy">Questions</h2>
          <p className="mt-2">For any question about your enquiry or your information, contact the café directly — Basavanagudi at <a href={business.branches[0].phoneHref} className="underline underline-offset-4 text-navy">{business.branches[0].phoneDisplay}</a> or Shanti Nagar at <a href={business.branches[1].phoneHref} className="underline underline-offset-4 text-navy">{business.branches[1].phoneDisplay}</a>.</p>
        </section>
      </div>
    </section>
  );
}
