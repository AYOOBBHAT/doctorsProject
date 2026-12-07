import type { MetadataRoute } from "next";

import { getAllColorectalTreatmentSlugs } from "@/config/colorectal";
import { colorectalPageContent } from "@/config/colorectalSurgery";
import { getAllHerniaTreatmentSlugs } from "@/config/hernia";
import { herniaPageContent } from "@/config/herniaSurgery";
import { getAllLaparoscopicTreatmentSlugs } from "@/config/laparoscopic";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";
import { approvedServices } from "@/config/services";
import {
  approvedSpecialities,
  hubRedirectSpecialitySlugs,
} from "@/config/specialities";
import { siteConfig } from "@/config/site";
import { getPublishedVideoSlugs } from "@/sanity/lib/videos";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  let videoSlugs: string[] = [];
  try {
    videoSlugs = await getPublishedVideoSlugs();
  } catch {
    // Build/runtime without Sanity access still ships static URLs.
  }

  const hasPublishedVideos = videoSlugs.length > 0;

  const staticEntries: MetadataRoute.Sitemap = [
    {
      // Match homepage canonical / Open Graph URL (no trailing slash).
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/specialities`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}${colorectalPageContent.listingHref}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}${laparoscopicPageContent.listingHref}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}${herniaPageContent.listingHref}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // Omit empty `/videos` listing while no published videos exist.
    ...(hasPublishedVideos
      ? [
          {
            url: `${base}/videos`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // Skip specialities consolidated onto treatment hubs (see next.config redirects).
    ...approvedSpecialities
      .filter(
        (item) =>
          !(hubRedirectSpecialitySlugs as readonly string[]).includes(
            item.slug,
          ),
      )
      .map((item) => ({
        url: `${base}${item.href}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ...approvedServices.map((item) => ({
      url: `${base}${item.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllColorectalTreatmentSlugs().map((slug) => ({
      url: `${base}/colorectal-surgery/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllLaparoscopicTreatmentSlugs().map((slug) => ({
      url: `${base}/laparoscopic-surgery/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllHerniaTreatmentSlugs().map((slug) => ({
      url: `${base}/hernia-surgery/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const videoEntries: MetadataRoute.Sitemap = videoSlugs.map((slug) => ({
    url: `${base}/videos/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...videoEntries];
}
