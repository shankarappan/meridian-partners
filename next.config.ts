import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/meridian-partners" : "";

const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath || undefined,
  env: {
    // Used by withBase() for public image/icon paths in static export
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    // Isolate this app from the parent Lets Split lockfile/workspace
    root: appRoot,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
