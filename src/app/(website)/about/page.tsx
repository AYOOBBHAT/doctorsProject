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
import { siteConfig } from "@/config/site";
import { getDoctorProfile } from "@/sanity/lib/doctor";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

export const metadata: Metadata = {
  title: `About ${siteConfig.doctorName}`,
  description: `Professional profile of ${siteConfig.doctorName} — ${siteConfig.descriptor}.`,
};

/**
 * Doctor profile — Step 6.1.
 */
export default async function AboutPage() {
  const [doctor, contact] = await Promise.all([
    getDoctorProfile(),
    getPublicContactDetails(),
  ]);

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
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
