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
import { aboutPageContent } from "@/config/about";
import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig } from "@/config/site";
import { buildFoundationSchemaGraph } from "@/lib/schema/foundation";
import {
  metadataBrandedTitle,
  metadataDocumentTitle,
} from "@/lib/seo/metadataTitle";
import { getDoctorProfile } from "@/sanity/lib/doctor";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

const aboutPath = "/about";
const aboutCanonical = `${siteConfig.url}${aboutPath}`;

const fallbackTitle = `About ${siteConfig.doctorName}`;
const fallbackDescription = aboutPageContent.metaDescriptionFallback;
const fallbackOgImage = {
  url: doctorIntroContent.fallbackPortrait.src,
  width: doctorIntroContent.fallbackPortrait.width,
  height: doctorIntroContent.fallbackPortrait.height,
  alt: doctorIntroContent.fallbackPortrait.alt,
} as const;

/**
 * About metadata — prefers published Sanity doctor SEO + portrait when present.
 */
export async function generateMetadata(): Promise<Metadata> {
  const doctor = await getDoctorProfile();

  const title = metadataDocumentTitle(
    doctor?.seo?.metaTitle?.trim() || fallbackTitle,
  );
  const description =
    doctor?.seo?.metaDescription?.trim() || fallbackDescription;
  const brandedTitle = metadataBrandedTitle(title);

  const portrait = doctor?.portrait;
  const ogImage = portrait?.secureUrl
    ? {
        url: portrait.secureUrl,
        width: portrait.width || doctorIntroContent.fallbackPortrait.width,
        height: portrait.height || doctorIntroContent.fallbackPortrait.height,
        alt:
          portrait.alt?.trim() ||
          `Portrait of ${siteConfig.doctorName}`,
      }
    : fallbackOgImage;

  return {
    title,
    description,
    alternates: {
      canonical: aboutCanonical,
    },
    openGraph: {
      title: brandedTitle,
      description,
      url: aboutCanonical,
      siteName: siteConfig.name,
      type: "profile",
      locale: "en_IN",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [ogImage.url],
    },
  };
}

/**
 * Doctor profile — Step 6.1 / Phase 2C.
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
