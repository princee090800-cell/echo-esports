// Central business configuration for Echo Esports Gaming Cafe, Bengaluru.
// VERIFIED vs UNVERIFIED is tracked per field. Nothing here is invented:
// see VERIFICATION.md for sources. Edit this file to update rates, specs,
// branches or links — every page reads from here.
export const business = {
  name: "Echo Esports Gaming Cafe",
  shortName: "ECHO",
  tagline: "FIND YOUR FREQUENCY.",
  campaign: "Play. Connect. Repeat.",
  siteUrl: "https://princee090800-cell.github.io/echo-esports",
  googleListing: "https://share.google/cvR7EGDiaPzYUDAyQ",
  officialSite: "https://echoesports.gg/",
  instagramHandle: "@gaming_ki_dukaan",
  instagramUrl: "https://www.instagram.com/gaming_ki_dukaan",
  // Hours differ across public directories (see VERIFICATION.md):
  // Basavanagudi is listed as 9:00 AM–10:00 PM in the brief, 11:00 AM–11:00
  // PM on KHEL-O, and "24 hours" on one directory. Shanti Nagar is listed
  // as 8:30 AM–10:30 PM in the brief. Shown as listed — confirm.
  hoursListed: "9:00 AM – 10:00 PM",
  hoursNote:
    "Basavanagudi as listed — Shanti Nagar 8:30 AM – 10:30 PM; hours differ across directories, please confirm with the café",
  // Ratings vary by source (see VERIFICATION.md) — show the rating only,
  // never a review count, and always link to Google.
  ratings: { basavanagudi: "5.0", shantiNagar: "4.9" },
  branches: [
    {
      id: "basavanagudi",
      label: "Branch 01 — Basavanagudi",
      name: "Basavanagudi",
      status: "Open",
      address:
        "4th and 5th Floor, 1, National High School Road, near National High School, Vishweshwarapura, Basavanagudi, Bengaluru, Karnataka 560004, India",
      shortAddress: "Basavanagudi, Bengaluru",
      phoneDisplay: "+91 99645 59967",
      phoneHref: "tel:+919964559967",
      whatsappNumber: "919964559967",
      whatsappBase: "https://wa.me/919964559967",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Echo+Esports+Gaming+Cafe+Basavanagudi+Bengaluru+560004",
      mapsEmbed:
        "https://www.google.com/maps?q=Echo+Esports+Gaming+Cafe+Basavanagudi+Bengaluru+560004&output=embed",
      hours: "9:00 AM – 10:00 PM",
      hoursStart: "09:00",
      hoursEnd: "22:00",
      hoursVerified: false,
      rating: "5.0",
      verified: true,
      source: "Brief + Justdial/KHEL-O (hours differ across directories — to confirm)",
      // Nearest metro, per GamingNation's Echo review (Aug 2026) — a
      // third-party guide, not the café. Shown as a guide, not a fact.
      metro: "Nearest metro: Jayanagar or Rashtriya Vidyalaya Road, then auto to National High School Road (per GamingNation guide)",
    },
    {
      id: "shanti-nagar",
      label: "Branch 02 — Shanti Nagar",
      name: "Shanti Nagar",
      status: "Open",
      address:
        "3rd Floor, H.R.B. Chambers, Andree Road, Bheemanna Garden, Shanthi Pura, Shanti Nagar, Bengaluru, Karnataka 560027, India",
      shortAddress: "Shanti Nagar, Bengaluru",
      phoneDisplay: "+91 96322 68188",
      phoneHref: "tel:+919632268188",
      whatsappNumber: "919632268188",
      whatsappBase: "https://wa.me/919632268188",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Echo+Esports+Gaming+Cafe+Shanti+Nagar+Bengaluru+560027",
      mapsEmbed:
        "https://www.google.com/maps?q=Echo+Esports+Gaming+Cafe+Shanti+Nagar+Bengaluru+560027&output=embed",
      hours: "8:30 AM – 10:30 PM",
      hoursStart: "08:30",
      hoursEnd: "22:30",
      hoursVerified: false,
      rating: "4.9",
      verified: true,
      source: "Brief (hours as listed — to confirm)",
      metro: "Nearest metro: Shanti Nagar (Purple Line), Andree Road a short walk/auto from the station (per GamingNation guide)",
    },
  ],
  // No hardware specifications are published for Echo Esports (see
  // VERIFICATION.md). Third-party directories claim RTX 4060/4070 Ti and
  // 240Hz displays, but those are directory claims, not owner-confirmed,
  // so no specs are shown anywhere on this site.
  hardwareNote:
    "Hardware specifications are not published by the café — enquire to confirm the setup at your branch.",
  // No prices anywhere on the official site (JS shell, checked 2026-12-06).
  // Third-party directories quote varying ranges (₹60–150/hr); they are
  // directory claims, not the café's rates, so they are NOT used here.
  pricing: {
    verified: false,
    note: "No rates are published on the café's official website. Enquire for current rates — the café confirms pricing per branch and per session.",
  },
  // No confirmed game catalogue (official site is a JS shell; screen
  // content in venue photos is NOT a catalogue). Games page is enquiry-only.
  games: [] as { title: string; genre: string; platform: string; age: string; players: string }[],
  gameRequestGenres: [
    "Tactical Shooter",
    "Sports / Football",
    "Racing",
    "Fighting",
    "Open World",
    "Battle Royale",
    "Party / Casual",
    "Something else",
  ],
  // No genuine review quotes are available for Echo (unlike G.O.A.T, whose
  // official site quoted Google reviews). The site links to Google only.
  reviews: [] as { quote: string; name: string; source: string }[],
} as const;

export type BranchId = "basavanagudi" | "shanti-nagar";

export function branchById(id: string) {
  return business.branches.find((b) => b.id === id) ?? business.branches[0];
}

export const BRANCH_STORAGE_KEY = "echo-branch";

export type ExperienceId = "pc" | "ps5" | "casual" | "competitive" | "group";

export const experiences: {
  id: ExperienceId;
  name: string;
  tagline: string;
  description: string;
  players: string;
  available: boolean;
  note?: string;
  href: string;
}[] = [
  {
    id: "pc",
    name: "PC Gaming",
    tagline: "Your game. Your squad. Your arena.",
    description:
      "High-performance PC gaming in Echo's dark-blue halls — rows of stations built for ranked grinds, squad nights and long sessions. Hardware specs are not published — enquire to confirm the setup at your branch.",
    players: "Solo or squad",
    available: true,
    note: "Specs not published — enquire.",
    href: "/gaming#pc-gaming",
  },
  {
    id: "ps5",
    name: "PlayStation 5",
    tagline: "Your game. Your space.",
    description:
      "Console gaming on PlayStation 5 — big-screen sessions with your squad. Lounge details and game availability are confirmed by the café for your session.",
    players: "1–4 players",
    available: true,
    note: "Confirm availability per branch.",
    href: "/gaming#playstation-5",
  },
  {
    id: "casual",
    name: "Casual Gaming",
    tagline: "Tune in and play.",
    description:
      "Drop in for a casual session — no pressure, no ranked grind. Pick a game, grab a station, play. Ask the branch which titles are available for your session.",
    players: "Solo or with friends",
    available: true,
    note: "Enquire to confirm.",
    href: "/games",
  },
  {
    id: "competitive",
    name: "Competitive Gaming",
    tagline: "Find your frequency.",
    description:
      "Ranked grinds and competitive play in rooms built for focus. Tournament announcements appear on the events page only when the café confirms them.",
    players: "Solo or squad",
    available: true,
    note: "No events confirmed yet.",
    href: "/events",
  },
  {
    id: "group",
    name: "Group Gaming",
    tagline: "Bring your squad.",
    description:
      "Group sessions with friends side by side — book together and play together. Larger groups mention it in the booking notes and the café confirms the setup.",
    players: "2–6+ players",
    available: true,
    note: "Groups of 6+ — mention in notes.",
    href: "/gaming#squad-gaming",
  },
];

export function whatsappLink(message: string, branchId?: string): string {
  const branch = branchId ? branchById(branchId) : business.branches[0];
  return `${branch.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(opts: {
  branch: string;
  experience: string;
  date: string;
  time: string;
  duration: string;
  players: string;
  name: string;
}): string {
  return [
    "Hello Echo Esports, I would like to enquire about a gaming session.",
    "",
    `Branch: ${opts.branch}`,
    `Experience: ${opts.experience}`,
    `Preferred date: ${opts.date}`,
    `Preferred time: ${opts.time}`,
    `Duration: ${opts.duration}`,
    `Number of players: ${opts.players}`,
    `Name: ${opts.name}`,
    "",
    "Please confirm availability and pricing.",
  ].join("\n");
}
