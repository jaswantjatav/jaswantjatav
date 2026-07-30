import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/**
 * GitHub Pages — user site: https://jaswantjatav.github.io
 *
 * Requirements for static hosting:
 * - output: "export" → writes HTML/CSS/JS to `out/`
 * - trailingSlash: true → directory URLs work on Pages
 * - images.unoptimized: true → no Image Optimization server
 * - empty basePath for username.github.io (root site)
 *
 * Override with NEXT_PUBLIC_BASE_PATH only for project sites
 * (e.g. /repo-name). Leave unset for jaswantjatav.github.io.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Silence multi-lockfile root inference when a parent folder also has npm locks
  turbopack: {
    root: projectRoot,
  },
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
};

export default nextConfig;
