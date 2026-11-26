import type { Metadata } from "next";

import { InsightsContactCta } from "@/components/insights/InsightsContactCta";
import { InsightsFeatured } from "@/components/insights/InsightsFeatured";
import { InsightsHero } from "@/components/insights/InsightsHero";
import { InsightsListing } from "@/components/insights/InsightsListing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { insightsPageContent } from "@/config/insightsPage";
import { siteConfig } from "@/config/site";
import { getInsightsList } from "@/sanity/lib/posts";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

type InsightsPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    page?: string | string[];
  }>;
};

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export const metadata: Metadata = {
  title: "Insights",
  description: insightsPageContent.hero.supportingText,
  alternates: {
    canonical: insightsPageContent.listingHref,
  },
  openGraph: {
    title: `Insights | ${siteConfig.name}`,
    description: insightsPageContent.hero.supportingText,
    url: `${siteConfig.url}${insightsPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Insights | ${siteConfig.name}`,
    description: insightsPageContent.hero.supportingText,
  },
};

/**
 * Insights article listing — Step 6.3.
 */
export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const params = await searchParams;
  const categorySlug = firstParam(params.category);
  const pageRaw = firstParam(params.page);
  const page = pageRaw ? Number.parseInt(pageRaw, 10) : 1;

  const [data, contact] = await Promise.all([
    getInsightsList({
      categorySlug,
      page: Number.isFinite(page) ? page : 1,
    }),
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
        name: "Insights",
        item: `${siteConfig.url}${insightsPageContent.listingHref}`,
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
        <InsightsHero />
        {data.featured ? <InsightsFeatured post={data.featured} /> : null}
        <InsightsListing data={data} />
        <InsightsContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
