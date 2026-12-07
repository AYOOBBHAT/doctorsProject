import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { VideosContactCta } from "@/components/videos/VideosContactCta";
import { VideosFeatured } from "@/components/videos/VideosFeatured";
import { VideosHero } from "@/components/videos/VideosHero";
import { VideosListing } from "@/components/videos/VideosListing";
import { siteConfig } from "@/config/site";
import { videosPageContent } from "@/config/videosPage";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";
import {
  getPublishedVideoSlugs,
  getVideosList,
} from "@/sanity/lib/videos";

type VideosPageProps = {
  searchParams: Promise<{
    page?: string | string[];
  }>;
};

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

/**
 * Empty listing has little standalone index value — noindex while unpublished.
 * When videos exist, restore indexability (sitemap listing returns too).
 */
export async function generateMetadata(): Promise<Metadata> {
  const publishedSlugs = await getPublishedVideoSlugs();
  const hasPublishedVideos = publishedSlugs.length > 0;

  return {
    title: "Educational Videos",
    description: videosPageContent.hero.supportingText,
    alternates: {
      canonical: videosPageContent.listingHref,
    },
    robots: hasPublishedVideos
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: `Educational Videos | ${siteConfig.name}`,
      description: videosPageContent.hero.supportingText,
      url: `${siteConfig.url}${videosPageContent.listingHref}`,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary",
      title: `Educational Videos | ${siteConfig.name}`,
      description: videosPageContent.hero.supportingText,
    },
  };
}

/**
 * Educational video library listing — Step 6.4.
 */
export default async function VideosPage({ searchParams }: VideosPageProps) {
  const params = await searchParams;
  const pageRaw = firstParam(params.page);
  const page = pageRaw ? Number.parseInt(pageRaw, 10) : 1;

  const [data, contact] = await Promise.all([
    getVideosList({ page: Number.isFinite(page) ? page : 1 }),
    getPublicContactDetails(),
  ]);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteConfig.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Videos",
        item: `${siteConfig.url}${videosPageContent.listingHref}`,
      },
    ],
  };

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd),
          }}
        />
        <VideosHero />
        {data.featured ? <VideosFeatured video={data.featured} /> : null}
        <VideosListing data={data} />
        <VideosContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
