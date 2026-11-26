import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { VideoDetailHero } from "@/components/videos/VideoDetailHero";
import { VideoPlayerSection } from "@/components/videos/VideoPlayerSection";
import { VideoRelated } from "@/components/videos/VideoRelated";
import { VideosContactCta } from "@/components/videos/VideosContactCta";
import { siteConfig } from "@/config/site";
import { videosPageContent } from "@/config/videosPage";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";
import {
  getPublishedVideoBySlug,
  getPublishedVideoSlugs,
  getRelatedVideos,
  hasPlayableVideo,
} from "@/sanity/lib/videos";

type VideoPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getPublishedVideoSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: VideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = await getPublishedVideoBySlug(slug);

  if (!video) {
    return {
      title: "Video not found",
      robots: { index: false, follow: false },
    };
  }

  const title =
    video.seo?.metaTitle?.trim() || video.title?.trim() || "Educational video";
  const description =
    video.seo?.metaDescription?.trim() ||
    video.description?.trim() ||
    `${title} — educational video from ${siteConfig.name}.`;
  const canonicalPath = `/videos/${slug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
  const ogImage = video.media?.thumbnailUrl?.trim();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "video.other",
      locale: "en_IN",
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: video.media?.width,
                height: video.media?.height,
                alt: title,
              },
            ],
          }
        : {}),
      ...(hasPlayableVideo(video) && video.media?.secureUrl
        ? {
            videos: [
              {
                url: video.media.secureUrl,
                width: video.media.width,
                height: video.media.height,
                type: video.media.format
                  ? `video/${video.media.format}`
                  : undefined,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

/**
 * Individual educational video — Step 6.4.
 */
export default async function VideoDetailPage({ params }: VideoPageProps) {
  const { slug } = await params;
  const video = await getPublishedVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const [related, contact] = await Promise.all([
    getRelatedVideos(video),
    getPublicContactDetails(),
  ]);

  const title = video.title?.trim() || "Untitled video";
  const canonicalUrl = `${siteConfig.url}/videos/${slug}`;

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
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: canonicalUrl,
      },
    ],
  };

  const videoJsonLd: Record<string, unknown> | null = hasPlayableVideo(video)
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: title,
        contentUrl: video.media!.secureUrl,
        embedUrl: canonicalUrl,
        ...(video.description?.trim()
          ? { description: video.description.trim() }
          : {}),
        ...(video.publishedAt ? { uploadDate: video.publishedAt } : {}),
        ...(video.media?.thumbnailUrl
          ? { thumbnailUrl: [video.media.thumbnailUrl] }
          : {}),
        ...(typeof video.media?.duration === "number" &&
        video.media.duration > 0
          ? { duration: `PT${Math.round(video.media.duration)}S` }
          : {}),
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      }
    : null;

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
        {videoJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(videoJsonLd),
            }}
          />
        ) : null}
        <VideoDetailHero video={video} />
        <VideoPlayerSection video={video} />
        <Section tone="white" spacing="sm" aria-label="Back to videos">
          <Container width="wide" className="max-w-4xl">
            <Link
              href={videosPageContent.listingHref}
              className="font-heading text-small text-teal transition-colors hover:text-bright-teal"
            >
              ← {videosPageContent.detail.backLabel}
            </Link>
          </Container>
        </Section>
        <VideoRelated videos={related} />
        <VideosContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
