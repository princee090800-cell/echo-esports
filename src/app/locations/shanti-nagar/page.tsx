import type { Metadata } from "next";
import BranchDetail from "@/components/BranchDetail";

export const metadata: Metadata = { title: "Echo Esports — Shanti Nagar | Echo Esports Gaming Cafe", description: "Echo Esports Gaming Cafe, Shanti Nagar, Bengaluru — 3rd Floor, H.R.B. Chambers, Andree Road. Phone +91 96322 68188. Hours 8:30 AM – 10:30 PM as listed." };

export default function ShantiNagarPage() {
  return (
    <BranchDetail
      branchId="shanti-nagar"
      image="/images/real/players-arena.webp"
      imageAlt="Real venue photograph: two players gaming on PCs in a bright arena"
    />
  );
}
