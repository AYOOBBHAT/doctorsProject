import type { Metadata } from "next";

import { HerniaContactCta } from "@/components/hernia/HerniaContactCta";
import { HerniaListing } from "@/components/hernia/HerniaListing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import {
  getHerniaDirectoryEntries,
  herniaPageContent,
} from "@/config/herniaSurgery";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: "Hernia Surgery",
  description: herniaPageContent.hero.supportingText,
  alternates: {
    canonical: herniaPageContent.listingHref,
  },
  openGraph: {
    title: `Hernia Surgery | ${siteConfig.name}`,
    description: herniaPageContent.hero.supportingText,
    url: `${siteConfig.url}${herniaPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Hernia Surgery | ${siteConfig.name}`,
    description: herniaPageContent.hero.supportingText,
  },
};

/**
 * Hernia Surgery directory — static guides for The Surgeon House.
 */
export default async function HerniaSurgeryPage() {
  const [contact] = await Promise.all([getPublicContactDetails()]);
  const entries = getHerniaDirectoryEntries();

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
        name: herniaPageContent.listingLabel,
        item: `${siteConfig.url}${herniaPageContent.listingHref}`,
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
        <HerniaListing entries={entries} />
        <MedicalReviewAttribution />
        <HerniaContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
