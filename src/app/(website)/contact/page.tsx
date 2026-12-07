import type { Metadata } from "next";

import { ContactSection } from "@/components/home/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactPageContent } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { buildContactPageSchema } from "@/lib/schema/contact";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: contactPageContent.title,
  description: contactPageContent.description,
  alternates: {
    canonical: contactPageContent.href,
  },
  openGraph: {
    title: `${contactPageContent.title} | ${siteConfig.name}`,
    description: contactPageContent.description,
    url: `${siteConfig.url}${contactPageContent.href}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `${contactPageContent.title} | ${siteConfig.name}`,
    description: contactPageContent.description,
  },
};

/**
 * Dedicated contact route — verified clinic details only.
 */
export default async function ContactPage() {
  const contact = await getPublicContactDetails();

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
        name: "Contact",
        item: `${siteConfig.url}${contactPageContent.href}`,
      },
    ],
  };

  const contactPageSchema = buildContactPageSchema();

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <JsonLd data={breadcrumbJsonLd} />
        <JsonLd data={contactPageSchema} />
        <ContactSection
          contact={contact}
          headingLevel={1}
          heading={contactPageContent.pageHeading}
        />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
