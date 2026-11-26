import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleAuthor } from "@/components/insights/ArticleAuthor";
import { ArticleBody } from "@/components/insights/ArticleBody";
import { ArticleHero } from "@/components/insights/ArticleHero";
import { ArticleRelated } from "@/components/insights/ArticleRelated";
import { InsightsContactCta } from "@/components/insights/InsightsContactCta";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { insightsPageContent } from "@/config/insightsPage";
import { siteConfig } from "@/config/site";
import {
  getPublishedPostBySlug,
  getPublishedPostSlugs,
  getRelatedPosts,
} from "@/sanity/lib/posts";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getPublishedPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Article not found",
      robots: { index: false, follow: false },
    };
  }

  const title = post.seo?.metaTitle?.trim() || post.title?.trim() || "Insight";
  const description =
    post.seo?.metaDescription?.trim() ||
    post.excerpt?.trim() ||
    `${title} — educational insight from ${siteConfig.name}.`;
  const canonicalPath = `/insights/${slug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
  const ogImage = post.mainImage?.secureUrl;
  const authorName = post.author?.name?.trim();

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
      type: "article",
      locale: "en_IN",
      publishedTime: post.publishedAt,
      ...(authorName ? { authors: [authorName] } : {}),
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: post.mainImage?.width,
                height: post.mainImage?.height,
                alt: post.mainImage?.alt?.trim() || title,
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
 * Individual insight article — Step 6.3.
 */
export default async function InsightArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [related, contact] = await Promise.all([
    getRelatedPosts(post),
    getPublicContactDetails(),
  ]);

  const title = post.title?.trim() || "Untitled article";
  const canonicalUrl = `${siteConfig.url}/insights/${slug}`;
  const authorName = post.author?.name?.trim();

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
        name: "Insights",
        item: `${siteConfig.url}${insightsPageContent.listingHref}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: canonicalUrl,
      },
    ],
  };

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    mainEntityOfPage: canonicalUrl,
    ...(post.excerpt?.trim() ? { description: post.excerpt.trim() } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.mainImage?.secureUrl
      ? { image: [post.mainImage.secureUrl] }
      : {}),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  if (authorName) {
    articleJsonLd.author = {
      "@type": "Person",
      name: authorName,
      ...(post.author?.professionalTitle?.trim()
        ? { jobTitle: post.author.professionalTitle.trim() }
        : {}),
      url: `${siteConfig.url}${insightsPageContent.aboutHref}`,
    };
  }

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleJsonLd),
          }}
        />
        <ArticleHero post={post} />
        <ArticleBody post={post} />
        {post.author?.name?.trim() ? (
          <ArticleAuthor author={post.author} />
        ) : null}
        <Section tone="white" spacing="sm" aria-label="Back to insights">
          <Container width="narrow">
            <Link
              href={insightsPageContent.listingHref}
              className="font-heading text-small text-teal transition-colors hover:text-bright-teal"
            >
              ← {insightsPageContent.article.backLabel}
            </Link>
          </Container>
        </Section>
        <ArticleRelated posts={related} />
        <InsightsContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
