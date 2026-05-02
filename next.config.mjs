/** @type {import('next').NextConfig} */

// Set DEPLOY_TARGET=github-pages before `npm run build` to produce a fully
// static export in `out/`. For Vercel deployment leave DEPLOY_TARGET unset —
// dynamic OG / favicon / Twitter-image routes only work on a Node/edge host.
const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  ...(isGitHubPages
    ? {
        output: "export",
        images: { unoptimized: true },
        trailingSlash: true,
        basePath,
        assetPrefix: basePath,
      }
    : {}),
};

export default nextConfig;
