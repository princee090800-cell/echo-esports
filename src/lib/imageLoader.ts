// Custom image loader for static export (output: 'export').
// The default loader is server-only, and `unoptimized` images ignore
// basePath/assetPrefix — which breaks images on GitHub Pages project
// sites served under /megagamerz/. This loader prefixes the Pages
// basePath (NEXT_PUBLIC_BASE_PATH) when set, and is a plain passthrough
// for local / Vercel builds.
export default function imageLoader({ src }: { src: string }): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (src.startsWith("http")) return src;
  return `${basePath}${src}`;
}
