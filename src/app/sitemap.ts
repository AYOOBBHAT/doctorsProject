import type { MetadataRoute } from "next";

import { getAllColorectalTreatmentSlugs } from "@/config/colorectal";
import { colorectalPageContent } from "@/config/colorectalSurgery";
import { getAllHerniaTreatmentSlugs } from "@/config/hernia";
import { herniaPageContent } from "@/config/herniaSurgery";
import { getAllLaparoscopicTreatmentSlugs } from "@/config/laparoscopic";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";
import { approvedServices } from "@/config/services";
import { approvedSpecialities } from "@/config/specialities";
import { siteConfig } from "@/config/site";
import { getPublishedPostSlugs } from "@/sanity/lib/posts";
import { getPublishedVideoSlugs } from "@/sanity/lib/videos";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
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
    {
      url: `${base}/insights`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/videos`,
      lastModified: now,
      changeFrequency: "weekly",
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
    ...approvedSpecialities.map((item) => ({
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

  let postSlugs: string[] = [];
  let videoSlugs: string[] = [];
  try {
    [postSlugs, videoSlugs] = await Promise.all([
      getPublishedPostSlugs(),
      getPublishedVideoSlugs(),
    ]);
  } catch {
    // Build/runtime without Sanity access still ships static URLs.
  }

  const articleEntries: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
    url: `${base}/insights/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const videoEntries: MetadataRoute.Sitemap = videoSlugs.map((slug) => ({
    url: `${base}/videos/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...articleEntries, ...videoEntries];
}
