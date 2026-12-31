import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build writes a plain HTML copy to ./out for previews.
// A normal build is what GoDaddy Node.js Hosting runs.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true, // same address style as the WordPress site
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // Pages that need logins and a database end in .lms.tsx and only exist on a real server.
  // The GitHub Pages draft gets the matching .draft.tsx page instead, where there is one.
  pageExtensions: [...(staticExport ? ["draft.tsx"] : ["lms.tsx", "lms.ts"]), "tsx", "ts"],
  ...(staticExport
    ? { output: "export", images: { unoptimized: true } }
    : {
        serverExternalPackages: ["mysql2", "nodemailer"],
        headers: async () => [
          {
            source: "/:path*",
            headers: [
              { key: "X-Frame-Options", value: "DENY" },
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            ],
          },
        ],
      }),
};

export default nextConfig;
