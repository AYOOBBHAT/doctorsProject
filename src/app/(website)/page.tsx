import { ApproachVideoSection } from "@/components/home/ApproachVideoSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection";
import { HomeHero } from "@/components/home/HomeHero";
import { InsightsSection } from "@/components/home/InsightsSection";
import { PatientJourneySection } from "@/components/home/PatientJourneySection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { SpecialitiesSection } from "@/components/home/SpecialitiesSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  getLatestInsights,
  getLatestVideos,
} from "@/sanity/lib/insights";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";
import { getHomepageSpecialities } from "@/sanity/lib/specialities";

/**
 * Homepage — Design Option 5 visual system.
 */
export default async function HomePage() {
  const [specialities, posts, videos, contact] = await Promise.all([
    getHomepageSpecialities(),
    getLatestInsights(),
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
        <InsightsSection posts={posts} videos={videos} />
        <ContactSection contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
