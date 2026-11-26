import type { Metadata } from "next";

import { LegalPageContent } from "@/components/legal/LegalPageContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  legalRoutes,
  privacyPolicySections,
} from "@/config/legal";
import { siteConfig } from "@/config/site";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: legalRoutes.privacy.title,
  description: legalRoutes.privacy.description,
  alternates: {
    canonical: legalRoutes.privacy.href,
  },
  openGraph: {
    title: `${legalRoutes.privacy.title} | ${siteConfig.name}`,
    description: legalRoutes.privacy.description,
    url: `${siteConfig.url}${legalRoutes.privacy.href}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: `${legalRoutes.privacy.title} | ${siteConfig.name}`,
    description: legalRoutes.privacy.description,
  },
};

/**
 * Privacy Policy — Step 6.5.
 * Draft website policy reflecting verified data practices only.
 */
export default async function PrivacyPolicyPage() {
  const contact = await getPublicContactDetails();

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <LegalPageContent
          title={legalRoutes.privacy.title}
          eyebrow="Legal"
          sections={privacyPolicySections}
          contact={contact}
          relatedHref={legalRoutes.terms.href}
          relatedLabel={legalRoutes.terms.label}
        />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
