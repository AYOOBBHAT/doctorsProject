import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { ServicesContactCta } from "@/components/services/ServicesContactCta";
import { ServicesListing } from "@/components/services/ServicesListing";
import { siteConfig } from "@/config/site";
import { servicesPageContent } from "@/config/servicesPage";
import { getDirectoryServices } from "@/sanity/lib/serviceDetail";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: "Services & Treatments",
  description: servicesPageContent.hero.supportingText,
  alternates: {
    canonical: servicesPageContent.listingHref,
  },
  openGraph: {
    title: `Services & Treatments | ${siteConfig.name}`,
    description: servicesPageContent.hero.supportingText,
    url: `${siteConfig.url}${servicesPageContent.listingHref}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `Services & Treatments | ${siteConfig.name}`,
    description: servicesPageContent.hero.supportingText,
  },
};

/**
 * Services directory — approved treatment guides for The Surgeon House.
 */
export default async function ServicesPage() {
  const [services, contact] = await Promise.all([
    getDirectoryServices(),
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
        name: "Services",
        item: `${siteConfig.url}${servicesPageContent.listingHref}`,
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
        <ServicesListing services={services} />
        <ServicesContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
