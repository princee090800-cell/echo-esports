import type { Config } from "tailwindcss";

// Echo Esports Gaming Cafe — brand tokens. Class names are the same as the
// G.O.A.T/Classmates clone base (navy/olive/cream/...) so shared components
// keep working; the VALUES are the Echo midnight-navy/violet/lavender identity.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#111827", // Midnight Navy — text, dark sections, primary buttons
        navyDeep: "#0B0F1A", // deeper navy — splash, hero base
        olive: "#44336B", // Deep Violet — primary action, selected states, hover
        oliveDeep: "#2E2450", // darker violet — hover
        cream: "#F4F2F8", // Soft Pearl — dominant light background
        clay: "#A69AC6", // Muted Lavender — stars, accents on dark, splash
        sage: "#E7E4F0", // light lavender grey — supporting section backgrounds
        warmwhite: "#FFFFFF",
        graphite: "#242630",
        titanium: "#9AA0AE",
        signature: "#44336B",
        crimson: "#2E2450",
        slateblue: "#627A9E",
        lavender: "#A69AC6",
        violet: "#44336B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
