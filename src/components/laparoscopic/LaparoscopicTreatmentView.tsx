import { LaparoscopicRelatedTreatments } from "@/components/laparoscopic/LaparoscopicRelatedTreatments";
import { LaparoscopicTreatmentOptions } from "@/components/laparoscopic/LaparoscopicTreatmentOptions";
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
import type { LaparoscopicTreatmentPageContent } from "@/config/laparoscopic/types";
import { laparoscopicPageContent } from "@/config/laparoscopicSurgery";
import { siteConfig } from "@/config/site";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type LaparoscopicTreatmentViewProps = {
  page: LaparoscopicTreatmentPageContent;
  contact: PublicContactDetails;
};

/**
 * Shared layout for static laparoscopic treatment pages —
 * mirrors the Colorectal Surgery treatment page structure.
 */
export function LaparoscopicTreatmentView({
  page,
  contact,
}: LaparoscopicTreatmentViewProps) {
  const canonicalPath = `/laparoscopic-surgery/${page.slug}`;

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
        name: laparoscopicPageContent.listingLabel,
        item: `${siteConfig.url}${laparoscopicPageContent.listingHref}`,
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
        <ServiceHero
          service={page}
          contact={contact}
          breadcrumbParent={{
            href: laparoscopicPageContent.listingHref,
            label: laparoscopicPageContent.listingLabel,
          }}
        />
        <ServiceProseSection
          id={page.overview.id}
          eyebrow={page.overview.eyebrow}
          heading={page.overview.heading}
          paragraphs={[...page.overview.paragraphs]}
          tone="white"
          headingId="laparoscopic-overview-heading"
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
          headingId="laparoscopic-consult-heading"
        />
        <ServiceDiagnosis content={page.diagnosis} />
        <LaparoscopicTreatmentOptions content={page.treatment} />
        {page.procedure ? (
          <ServiceProseSection
            id={page.procedure.id}
            eyebrow={page.procedure.eyebrow}
            heading={page.procedure.heading}
            paragraphs={[...page.procedure.paragraphs]}
            tone="white"
            headingId="laparoscopic-procedure-heading"
          />
        ) : null}
        {page.recovery ? (
          <ServiceProseSection
            id={page.recovery.id}
            eyebrow={page.recovery.eyebrow}
            heading={page.recovery.heading}
            paragraphs={[...page.recovery.paragraphs]}
            tone="ivory"
            headingId="laparoscopic-recovery-heading"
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
        <LaparoscopicRelatedTreatments content={page.related} />
        <MedicalReviewAttribution />
        <ServiceContactCta contact={contact} content={page.contactCta} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
