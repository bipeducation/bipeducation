import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build writes a plain HTML copy to ./out for previews.
// A normal build is what GoDaddy Node.js Hosting runs.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true, // same address style as the WordPress site
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  ...(staticExport ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
