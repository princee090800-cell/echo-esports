import type { Metadata } from "next";
import { Space_Grotesk, Manrope, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { StickyBook } from "@/components/Features";
import { business } from "@/config/business";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://princee090800-cell.github.io/echo-esports"),
  title: { default: "Echo Esports Gaming Cafe — Your Game. Your Arena. | Bengaluru", template: "%s | Echo Esports Gaming Cafe" },
  description:
    "Echo Esports Gaming Cafe, Bengaluru — competitive gaming, incredible setups and a community that shares your passion. PC gaming, PlayStation 5 and group gaming across Basavanagudi and Shanti Nagar.",
  keywords: ["Echo Esports", "gaming cafe Bengaluru", "gaming cafe Basavanagudi", "gaming cafe Shanti Nagar", "PC gaming Bengaluru", "PS5 gaming Bengaluru", "esports cafe Bengaluru", "gaming_ki_dukaan"],
  openGraph: {
    type: "website",
    siteName: "Echo Esports Gaming Cafe",
    images: [{ url: "/images/real/echo-hall.webp", width: 1024, height: 830, alt: "Echo Esports Gaming Cafe — real venue photograph of the dark-blue PC hall" }],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: "Echo Esports Gaming Cafe",
  description: "Gaming and esports café in Bengaluru — PC gaming, PlayStation 5, casual, competitive and group gaming across Basavanagudi and Shanti Nagar.",
  url: business.officialSite,
  sameAs: [business.instagramUrl],
  department: business.branches.map((b) => ({
    "@type": "EntertainmentBusiness",
    name: `Echo Esports Gaming Cafe — ${b.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: b.id === "basavanagudi" ? "560004" : "560027",
      addressCountry: "IN",
    },
    telephone: b.phoneDisplay,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg`} type="image/svg+xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-brass focus:text-ink focus:px-4 focus:py-2">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <StickyBook />
      </body>
    </html>
  );
}
