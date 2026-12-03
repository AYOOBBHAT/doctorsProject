import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/**
 * Public crawler policy for The Surgeon House.
 * Allows search engines and does not block AI crawlers by default.
 * API routes stay disallowed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
