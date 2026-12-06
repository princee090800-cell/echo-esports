import type { Metadata } from "next";
import ExperiencePage from "@/components/ExperiencePage";

export const metadata: Metadata = { title: "PlayStation 5 — Echo Esports Gaming Cafe", description: "PlayStation 5 gaming at Echo Esports Gaming Cafe, Bengaluru. Big-screen console sessions for your squad — lounge details and game availability are confirmed by the café." };

export default function ConsoleGamingPage() {
  return (
    <ExperiencePage
      eyebrow="Experience 02 — PlayStation 5"
      title="Your game. Your space."
      copy="Console gaming on PlayStation 5 — big-screen sessions with your squad. Lounge details and game availability are confirmed by the café for your session."
      image="/images/sup-ps5-controller.webp"
      imageAlt="Black PlayStation 5 controller with lavender rim light — generated product photograph"
      imageCaption="Product photograph — generated for this site, not a venue photograph."
      highlights={[
        ["Console sessions", "PlayStation 5 gaming at both branches — big-screen sessions with your squad in the room."],
        ["Built for groups", "1–4 players on the big screen, with your squad together — sports games, story runs and party titles."],
        ["Confirm your game", "No game catalogue is claimed here. Tell the branch the title you want and they confirm it for your session."],
        ["Both branches", "Console gaming is listed at Basavanagudi and Shanti Nagar. Lounge details are not published — enquire to confirm."],
      ]}
      availabilityNote="PS5 sessions are bookable by enquiry. Lounge availability, game titles and rates vary by branch and are confirmed by the café — no rates are published online."
      ctaExperience="a PS5 Session"
    />
  );
}
