import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}${basePath}/sitemap.xml`,
    host: siteConfig.url,
  };
}
