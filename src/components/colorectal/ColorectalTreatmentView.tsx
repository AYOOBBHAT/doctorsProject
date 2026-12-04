import { ColorectalRelatedTreatments } from "@/components/colorectal/ColorectalRelatedTreatments";
import { ColorectalTreatmentOptions } from "@/components/colorectal/ColorectalTreatmentOptions";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import { ServiceCauseList } from "@/components/service/ServiceCauseList";
import { ServiceContactCta } from "@/components/service/ServiceContactCta";
import { ServiceDiagnosis } from "@/components/service/ServiceDiagnosis";
import { ServiceFaqs } from "@/components/service/ServiceFaqs";
import { ServiceHero } from "@/components/service/ServiceHero";
import { ServiceProseSection } from "@/components/service/ServiceProseSection";
import { ServiceSymptomList } from "@/components/service/ServiceSymptomList";
import { ServiceTypes } from "@/components/service/ServiceTypes";
import type { ColorectalTreatmentPageContent } from "@/config/colorectal/types";
import { colorectalPageContent } from "@/config/colorectalSurgery";
import { siteConfig } from "@/config/site";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ColorectalTreatmentViewProps = {
  page: ColorectalTreatmentPageContent;
  contact: PublicContactDetails;
};

/**
 * Shared layout for static colorectal treatment pages —
 * mirrors the Rectal Prolapse treatment page structure.
 */
export function ColorectalTreatmentView({
  page,
  contact,
}: ColorectalTreatmentViewProps) {
  const canonicalPath = `/colorectal-surgery/${page.slug}`;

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
        name: colorectalPageContent.listingLabel,
        item: `${siteConfig.url}${colorectalPageContent.listingHref}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `${siteConfig.url}${canonicalPath}`,
      },
    ],
  };

  return (
    <SiteShell>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd),
          }}
        />
        <ServiceHero service={page} contact={contact} />
        <ServiceProseSection
          id={page.overview.id}
          eyebrow={page.overview.eyebrow}
          heading={page.overview.heading}
          paragraphs={[...page.overview.paragraphs]}
          tone="white"
          headingId="colorectal-overview-heading"
        />
        {page.types ? <ServiceTypes content={page.types} /> : null}
        <ServiceSymptomList content={page.symptoms} />
        <ServiceCauseList content={page.causes} />
        <ServiceProseSection
          id={page.whenToConsult.id}
          eyebrow={page.whenToConsult.eyebrow}
          heading={page.whenToConsult.heading}
          paragraphs={[...page.whenToConsult.paragraphs]}
          tone="white"
          headingId="colorectal-consult-heading"
        />
        <ServiceDiagnosis content={page.diagnosis} />
        <ColorectalTreatmentOptions content={page.treatment} />
        {page.procedure ? (
          <ServiceProseSection
            id={page.procedure.id}
            eyebrow={page.procedure.eyebrow}
            heading={page.procedure.heading}
            paragraphs={[...page.procedure.paragraphs]}
            tone="white"
            headingId="colorectal-procedure-heading"
          />
        ) : null}
        {page.recovery ? (
          <ServiceProseSection
            id={page.recovery.id}
            eyebrow={page.recovery.eyebrow}
            heading={page.recovery.heading}
            paragraphs={[...page.recovery.paragraphs]}
            tone="ivory"
            headingId="colorectal-recovery-heading"
          />
        ) : null}
        <ServiceFaqs
          content={{
            id: page.faqs.id,
            eyebrow: page.faqs.eyebrow,
            heading: page.faqs.heading,
            items: page.faqs.items.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          }}
        />
        <ColorectalRelatedTreatments content={page.related} />
        <MedicalReviewAttribution />
        <ServiceContactCta contact={contact} content={page.contactCta} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
