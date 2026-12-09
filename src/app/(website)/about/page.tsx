import type { Metadata } from "next";

import { AboutApproach } from "@/components/about/AboutApproach";
import { AboutContactCta } from "@/components/about/AboutContactCta";
import { AboutCredentials } from "@/components/about/AboutCredentials";
import { AboutIntroduction } from "@/components/about/AboutIntroduction";
import { AboutProfileHero } from "@/components/about/AboutProfileHero";
import { AboutSpecialities } from "@/components/about/AboutSpecialities";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig } from "@/config/site";
import { buildFoundationSchemaGraph } from "@/lib/schema/foundation";
import { getDoctorProfile } from "@/sanity/lib/doctor";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

const aboutTitle = `About ${siteConfig.doctorName}`;
const aboutDescription = `Professional profile of ${siteConfig.doctorName} — ${siteConfig.descriptor}.`;
const aboutPath = "/about";
const aboutOgImage = {
  url: doctorIntroContent.fallbackPortrait.src,
  width: doctorIntroContent.fallbackPortrait.width,
  height: doctorIntroContent.fallbackPortrait.height,
  alt: doctorIntroContent.fallbackPortrait.alt,
} as const;

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: {
    canonical: aboutPath,
  },
  openGraph: {
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    url: `${siteConfig.url}${aboutPath}`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [aboutOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${aboutTitle} | ${siteConfig.name}`,
    description: aboutDescription,
    images: [aboutOgImage.url],
  },
};

/**
 * Doctor profile — Step 6.1.
 */
export default async function AboutPage() {
  const [doctor, contact] = await Promise.all([
    getDoctorProfile(),
    getPublicContactDetails(),
  ]);

  const foundationSchema = buildFoundationSchemaGraph({
    physicianImageUrl: doctor?.portrait?.secureUrl,
    physicianDescription: doctor?.shortBio,
  });

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <JsonLd data={foundationSchema} />
        <AboutProfileHero doctor={doctor} />
        <AboutIntroduction doctor={doctor} />
        <AboutSpecialities doctor={doctor} />
        <AboutCredentials doctor={doctor} />
        <AboutApproach />
        <AboutContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
