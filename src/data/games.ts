// Games library data — v3 (2026-12-06).
//
// HONESTY RULE: no title on this list is confirmed by the café itself.
// The café's official site (echoesports.gg) is a JS shell with no usable
// content, and no catalogue is published. Every title below is REPORTED by
// a third-party directory (GamingNation's Echo review, Aug 2026, or its
// India-wide list) — shown on the site ONLY with an "Enquire to confirm
// availability" label, never as available. Titles the brief named as
// "potential titles to verify" (Valorant, CS2, EA FC, Tekken 8, Dota 2)
// are marked as such; Tekken 8 specifically is NOT confirmed anywhere —
// GamingNation's India list mentions only generic "Tekken" PS5 cabinets,
// so Tekken 8 is listed as unconfirmed, not as reported.
export type GameStatus = "reported" | "unconfirmed";

export interface ReportedGame {
  title: string;
  genre: string;
  platform: "PC" | "PlayStation 5" | "PC + PS5";
  players: string;
  status: GameStatus;
  source: string;
  briefPick?: boolean;
}

export const reportedGames: ReportedGame[] = [
  { title: "Valorant", genre: "Tactical Shooter", platform: "PC", players: "5v5 · Squad", status: "reported", source: "GamingNation Echo review (Aug 2026)", briefPick: true },
  { title: "Counter-Strike 2", genre: "Tactical Shooter", platform: "PC", players: "5v5 · Squad", status: "reported", source: "GamingNation Echo review (Aug 2026)", briefPick: true },
  { title: "EA Sports FC", genre: "Sports / Football", platform: "PlayStation 5", players: "1v1 · Versus", status: "reported", source: "GamingNation Echo review (Aug 2026)", briefPick: true },
  { title: "Dota 2", genre: "MOBA", platform: "PC", players: "5v5 · Squad", status: "reported", source: "GamingNation Echo review (Aug 2026)", briefPick: true },
  { title: "Tekken 8", genre: "Fighting", platform: "PlayStation 5", players: "1v1 · Versus", status: "unconfirmed", source: "Not confirmed — GamingNation's India list mentions generic 'Tekken' PS5 cabinets only; Tekken 8 itself is unverified", briefPick: true },
  { title: "BGMI (emulator)", genre: "Battle Royale", platform: "PC", players: "Solo · Squad", status: "reported", source: "GamingNation Echo review (Aug 2026)" },
  { title: "GTA V", genre: "Open World", platform: "PC", players: "Solo · Online", status: "reported", source: "GamingNation Echo review (Aug 2026)" },
  { title: "Apex Legends", genre: "Battle Royale", platform: "PC", players: "3-player squads", status: "reported", source: "GamingNation Echo review (Aug 2026)" },
  { title: "Forza Horizon 5", genre: "Racing", platform: "PC", players: "Solo · Online", status: "reported", source: "GamingNation Echo review (Aug 2026)" },
];

// Abstract generated visuals for game tiles — labelled as illustrations,
// never as official game artwork. No ripped key art anywhere.
export const gameTileVisuals: Record<string, string> = {
  "Tactical Shooter": "/images/sup-pc-tower.webp",
  "Sports / Football": "/images/sup-ps5-controller.webp",
  "MOBA": "/images/sup-keyboard-macro.webp",
  "Fighting": "/images/sup-ps5-controller.webp",
  "Battle Royale": "/images/sup-arena-crowd.webp",
  "Open World": "/images/sup-frequency.webp",
  "Racing": "/images/sup-mouse-macro.webp",
};
