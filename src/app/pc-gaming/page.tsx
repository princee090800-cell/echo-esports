import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "PC Gaming — Echo Esports Gaming Cafe", description: "PC gaming at Echo Esports Gaming Cafe, Bengaluru — rows of stations in the midnight-navy halls of Basavanagudi and Shanti Nagar. Hardware specs are not published — enquire to confirm." };

export default function PcGamingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 01 — PC Gaming"
      title="PC Gaming."
      copy="PC gaming in Echo's dark-blue halls — rows of stations built for ranked grinds, squad nights and long sessions. Hardware specs are not published — enquire to confirm the setup at your branch."
      image="/images/real/echo-hall.webp"
      imageAlt="Real venue photograph: Echo's dark-blue PC hall with rows of stations"
      imageCaption="Real venue photograph — supplied by the owner."
      highlights={[
        ["The halls", "Rows of PC stations in midnight-navy rooms, with game posters on the walls — the venue in the photos is the venue you walk into."],
        ["Built for squads", "Stations side by side, so your squad plays together. Confirm game availability with the branch."],
        ["Comfortable for long sessions", "Gaming chairs, maintained setups and clean rooms — ask the branch what's installed for your session."],
        ["Both branches", "PC gaming is listed at Basavanagudi and Shanti Nagar. Hardware specs are not published at either branch — enquire to confirm."],
      ]}
      availabilityNote="PC gaming is available at both branches. Hardware specs are not published — enquire to confirm the setup at your branch. No hourly rates are published online — enquire for current rates and the café will confirm availability and pricing for your session."
      ctaExperience="PC Gaming"
    />
  );
}
