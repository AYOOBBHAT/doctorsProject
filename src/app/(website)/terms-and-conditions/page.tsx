import type { Metadata } from "next";

import { LegalPageContent } from "@/components/legal/LegalPageContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { legalRoutes, termsSections } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: legalRoutes.terms.title,
  description: legalRoutes.terms.description,
  alternates: {
    canonical: legalRoutes.terms.href,
  },
  openGraph: {
    title: `${legalRoutes.terms.title} | ${siteConfig.name}`,
    description: legalRoutes.terms.description,
    url: `${siteConfig.url}${legalRoutes.terms.href}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `${legalRoutes.terms.title} | ${siteConfig.name}`,
    description: legalRoutes.terms.description,
  },
};

/**
 * Terms & Conditions — Step 6.5.
 * Draft website terms reflecting verified site scope only.
 */
export default async function TermsAndConditionsPage() {
  const contact = await getPublicContactDetails();

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <LegalPageContent
          title={legalRoutes.terms.title}
          eyebrow="Legal"
          sections={termsSections}
          contact={contact}
          relatedHref={legalRoutes.privacy.href}
          relatedLabel={legalRoutes.privacy.label}
        />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
