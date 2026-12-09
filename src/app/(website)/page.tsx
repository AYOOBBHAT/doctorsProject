import type { Metadata } from "next";

import { ApproachVideoSection } from "@/components/home/ApproachVideoSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection";
import { HomeHero } from "@/components/home/HomeHero";
import { PatientJourneySection } from "@/components/home/PatientJourneySection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { SpecialitiesSection } from "@/components/home/SpecialitiesSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeHeroContent } from "@/config/homeHero";
import { siteConfig } from "@/config/site";
import { buildFoundationSchemaGraph } from "@/lib/schema/foundation";
import { metadataBrandedTitle } from "@/lib/seo/metadataTitle";
import { getDoctorProfile } from "@/sanity/lib/doctor";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";
import { getHomepageSpecialities } from "@/sanity/lib/specialities";
import { getLatestVideos } from "@/sanity/lib/videos";

const homeOgImage = {
  url: "/images/brand/logo-mark.png",
  width: 256,
  height: 256,
  alt: siteConfig.name,
} as const;

const homeDocumentTitle = homeHeroContent.seoTitle;
const homeBrandedTitle = metadataBrandedTitle(homeDocumentTitle);

/**
 * Homepage metadata — descriptive title via layout template, apex canonical
 * without a trailing slash (aligned with sitemap + Open Graph URL).
 */
export const metadata: Metadata = {
  // Absolute title so the brand appears once even if the root template
  // does not rewrite the homepage document title in production.
  title: {
    absolute: homeBrandedTitle,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: homeBrandedTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [homeOgImage],
  },
  twitter: {
    card: "summary",
    title: homeBrandedTitle,
    description: siteConfig.description,
    images: [homeOgImage.url],
  },
};

/**
 * Homepage — Design Option 5 visual system.
 */
export default async function HomePage() {
  const [specialities, videos, contact, doctor] = await Promise.all([
    getHomepageSpecialities(),
    getLatestVideos(),
    getPublicContactDetails(),
    getDoctorProfile(),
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
        <HomeHero />
        <SpecialitiesSection specialities={specialities} />
        <FeaturedServicesSection />
        <PhilosophySection />
        <ApproachVideoSection videos={videos} />
        <PatientJourneySection />
        <ContactSection contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
