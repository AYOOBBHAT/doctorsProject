import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import { SpecialitiesContactCta } from "@/components/specialities/SpecialitiesContactCta";
import { SpecialitiesListing } from "@/components/specialities/SpecialitiesListing";
import { siteConfig } from "@/config/site";
import { specialitiesPageContent } from "@/config/specialitiesPage";
import { getHomepageSpecialities } from "@/sanity/lib/specialities";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: "Specialities",
  description: specialitiesPageContent.hero.supportingText,
  alternates: {
    canonical: specialitiesPageContent.listingHref,
  },
  openGraph: {
    title: `Specialities | ${siteConfig.name}`,
    description: specialitiesPageContent.hero.supportingText,
    url: `${siteConfig.url}${specialitiesPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Specialities | ${siteConfig.name}`,
    description: specialitiesPageContent.hero.supportingText,
  },
};

/**
 * Dedicated specialities listing — shows only the approved specialities.
 */
export default async function SpecialitiesPage() {
  const [specialities, contact] = await Promise.all([
    getHomepageSpecialities(),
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
        name: "Specialities",
        item: `${siteConfig.url}${specialitiesPageContent.listingHref}`,
      },
    ],
  };

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <SpecialitiesListing specialities={specialities} />
        <MedicalReviewAttribution />
        <SpecialitiesContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
