import type { Metadata } from "next";
import Link from "next/link";
import BookingFlow from "@/components/BookingFlow";
import { PageHead } from "@/components/Shared";
import { HowItWorks, Faq } from "@/components/Features";
import { business } from "@/config/business";

export const metadata: Metadata = { title: "Book a Session — Echo Esports Gaming Cafe", description: "Book a gaming session at Echo Esports Gaming Cafe, Bengaluru — Basavanagudi or Shanti Nagar. An enquiry on WhatsApp; the café confirms availability and pricing." };

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <PageHead index="B" label="Booking" title="Book your session." copy="An enquiry, not a confirmed booking: the café confirms availability and pricing after you send it on WhatsApp. No account, no payment." />
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-navy/15 bg-warmwhite p-5 sm:p-8">
            <BookingFlow />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-navy/55">
            No account is created and no payment is collected here. Your details go only into the WhatsApp message you choose to send to the branch you selected. See the <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
          </p>
        </div>
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="eyebrow text-olive">How it works</p>
            <div className="mt-5"><HowItWorks /></div>
            <div className="mt-8 border-l-2 border-olive pl-4 text-sm leading-relaxed text-navy/65">
              Hours differ across directories — Basavanagudi {business.branches[0].hours}, Shanti Nagar {business.branches[1].hours} (as listed — confirm). Preferred times are requests, not confirmed availability.
            </div>
          </div>
        </aside>
      </div>
      <div className="mt-14">
        <p className="eyebrow text-olive">Good to know</p>
        <h2 className="display mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold text-navy">Questions, answered straight.</h2>
        <div className="mt-8"><Faq /></div>
      </div>
    </section>
  );
}
