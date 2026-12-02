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
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";
import { getHomepageSpecialities } from "@/sanity/lib/specialities";
import { getLatestVideos } from "@/sanity/lib/videos";

/**
 * Homepage — Design Option 5 visual system.
 */
export default async function HomePage() {
  const [specialities, videos, contact] = await Promise.all([
    getHomepageSpecialities(),
    getLatestVideos(),
    getPublicContactDetails(),
  ]);

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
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
