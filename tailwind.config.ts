import type { Config } from "tailwindcss";

// Echo Esports Gaming Cafe v3 — DARK IMMERSIVE EDITORIAL.
// Ink-black fields, bone type, brass as the single restrained accent.
// No violet/lavender dominance (that was v1 + v2), no pearl-light sections.
// `clay`, `warmwhite` and `titanium` are kept ONLY because the verbatim
// Wordmark component (Nav.tsx) uses them — they are not design tokens here.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0B0F", // near-black — page background
        coal: "#13141B", // raised panel on ink
        coal2: "#1A1B24", // deeper panel / hover
        bone: "#EDE9DF", // primary text on dark
        ash: "#8F8C83", // muted text on dark
        ash2: "#6E6C66", // faintest text / hairline labels
        brass: "#C9A25E", // single restrained accent
        brassDeep: "#A9853F", // brass hover
        line: "rgba(237,233,223,0.14)", // hairline on dark
        lineStrong: "rgba(237,233,223,0.28)",
        clay: "#A69AC6", // Wordmark only — do not use in new design
        warmwhite: "#FFFFFF",
        titanium: "#9AA0AE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "monospace"],
        serif: ["var(--font-serif)", "Instrument Serif", "Georgia", "serif"],
      },
      maxWidth: {
        wide: "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
