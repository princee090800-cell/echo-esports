import type { Metadata } from "next";
import Link from "next/link";
import BookingFlow from "@/components/BookingFlow";
import { PageHead } from "@/components/Shared";
import { SquadBuilder } from "@/components/Features";

export const metadata: Metadata = { title: "Squad Booking — Echo Esports Gaming Cafe", description: "Book a group gaming session at Echo Esports Gaming Cafe, Bengaluru. Bring your squad — up to 6 players in one enquiry, or mention a larger group in the notes." };

export default function SquadBookingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <PageHead index="S" label="Squad booking" title="Bring your squad." copy="Group sessions with friends side by side — book together and play together. An enquiry, not a confirmed booking: the café confirms availability and pricing after you send it." />
      <p className="mt-4 max-w-2xl text-sm text-navy/60">Up to 6 players in one enquiry. For larger groups, mention the headcount in the booking notes and the café will confirm the setup. Preferred times are requests, not confirmed availability.</p>
      <div className="mt-10 border-y border-navy/15 py-10"><SquadBuilder /></div>
      <div className="mt-10 rounded-2xl border border-navy/15 bg-warmwhite p-5 sm:p-8">
        <BookingFlow />
      </div>
      <p className="mt-6 text-xs leading-relaxed text-navy/55">
        No account is created and no payment is collected here. Your details go only into the WhatsApp message you choose to send to the branch you selected. See the <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
      </p>
    </section>
  );
}
