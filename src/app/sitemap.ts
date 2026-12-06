import type { MetadataRoute } from "next";

const base = "https://princee090800-cell.github.io/echo-esports";
const routes = [
  "", "/experiences", "/pc-gaming", "/console-gaming", "/games", "/locations",
  "/locations/basavanagudi", "/locations/shanti-nagar", "/pricing", "/booking",
  "/squad-booking", "/events", "/community", "/gallery", "/about", "/contact", "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: "weekly", priority: r === "" ? 1 : 0.8 }));
}
