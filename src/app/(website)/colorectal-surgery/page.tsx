import type { Metadata } from "next";

import { ColorectalContactCta } from "@/components/colorectal/ColorectalContactCta";
import { ColorectalListing } from "@/components/colorectal/ColorectalListing";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import {
  colorectalPageContent,
  getColorectalDirectoryEntries,
} from "@/config/colorectalSurgery";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: "Colorectal Surgery",
  description: colorectalPageContent.hero.supportingText,
  alternates: {
    canonical: colorectalPageContent.listingHref,
  },
  openGraph: {
    title: `Colorectal Surgery | ${siteConfig.name}`,
    description: colorectalPageContent.hero.supportingText,
    url: `${siteConfig.url}${colorectalPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Colorectal Surgery | ${siteConfig.name}`,
    description: colorectalPageContent.hero.supportingText,
  },
};

/**
 * Colorectal Surgery directory — static condition guides for The Surgeon House.
 */
export default async function ColorectalSurgeryPage() {
  const [contact] = await Promise.all([getPublicContactDetails()]);
  const entries = getColorectalDirectoryEntries();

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
        name: colorectalPageContent.listingLabel,
        item: `${siteConfig.url}${colorectalPageContent.listingHref}`,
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
        <ColorectalListing entries={entries} />
        <MedicalReviewAttribution />
        <ColorectalContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
