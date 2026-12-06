import type { Metadata } from "next";
import BranchDetail from "@/components/BranchDetail";

export const metadata: Metadata = { title: "Echo Esports — Basavanagudi | Echo Esports Gaming Cafe", description: "Echo Esports Gaming Cafe, Basavanagudi, Bengaluru — 4th and 5th Floor, 1, National High School Road, near National High School. Phone +91 99645 59967. Hours 9:00 AM – 10:00 PM as listed." };

export default function BasavanagudiPage() {
  return (
    <BranchDetail
      branchId="basavanagudi"
      image="/images/real/echo-hall.webp"
      imageAlt="Real venue photograph: Echo's dark-blue PC hall with rows of stations"
    />
  );
}
