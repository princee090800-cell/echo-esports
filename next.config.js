/** @type {import('next').NextConfig} */
const isPages = process.env.GITHUB_PAGES === "true";
const nextConfig = {
  output: "export",
  // Static export needs a custom loader (default loader is server-only).
  // `unoptimized` was tried first: it ignores basePath/assetPrefix, so
  // images 404'd on the GitHub Pages project path /goat-gaming-cafe/.
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
  // GitHub Pages project site serves under /<repo>/ — basePath only for Pages builds.
  // Local dev / Vercel builds run with no basePath.
  ...(isPages ? { basePath: "/echo-esports", assetPrefix: "/echo-esports/" } : {}),
};
module.exports = nextConfig;
