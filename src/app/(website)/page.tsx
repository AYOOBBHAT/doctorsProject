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
import { siteConfig } from "@/config/site";
import { buildFoundationSchemaGraph } from "@/lib/schema/foundation";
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

/**
 * Title/description inherit from the root layout defaults.
 * This export only adds self-referencing canonical + social metadata.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_IN",
    images: [homeOgImage],
  },
  twitter: {
    card: "summary",
    title: siteConfig.name,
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
