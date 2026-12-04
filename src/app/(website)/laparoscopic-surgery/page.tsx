import type { Metadata } from "next";

import { LaparoscopicContactCta } from "@/components/laparoscopic/LaparoscopicContactCta";
import { LaparoscopicListing } from "@/components/laparoscopic/LaparoscopicListing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import {
  getLaparoscopicDirectoryEntries,
  laparoscopicPageContent,
} from "@/config/laparoscopicSurgery";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: "Laparoscopic Surgery",
  description: laparoscopicPageContent.hero.supportingText,
  alternates: {
    canonical: laparoscopicPageContent.listingHref,
  },
  openGraph: {
    title: `Laparoscopic Surgery | ${siteConfig.name}`,
    description: laparoscopicPageContent.hero.supportingText,
    url: `${siteConfig.url}${laparoscopicPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Laparoscopic Surgery | ${siteConfig.name}`,
    description: laparoscopicPageContent.hero.supportingText,
  },
};

/**
 * Laparoscopic Surgery directory — static treatment guides for The Surgeon House.
 */
export default async function LaparoscopicSurgeryPage() {
  const [contact] = await Promise.all([getPublicContactDetails()]);
  const entries = getLaparoscopicDirectoryEntries();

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
        name: laparoscopicPageContent.listingLabel,
        item: `${siteConfig.url}${laparoscopicPageContent.listingHref}`,
      },
    ],
  };

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <LaparoscopicListing entries={entries} />
        <MedicalReviewAttribution />
        <LaparoscopicContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
