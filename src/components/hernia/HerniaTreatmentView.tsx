import Link from "next/link";

import { HerniaRelatedTreatments } from "@/components/hernia/HerniaRelatedTreatments";
import { HerniaTreatmentOptions } from "@/components/hernia/HerniaTreatmentOptions";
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
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { HerniaTreatmentPageContent } from "@/config/hernia/types";
import { herniaPageContent } from "@/config/herniaSurgery";
import { siteConfig } from "@/config/site";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type HerniaTreatmentViewProps = {
  page: HerniaTreatmentPageContent;
  contact: PublicContactDetails;
};

export function HerniaTreatmentView({
  page,
  contact,
}: HerniaTreatmentViewProps) {
  const canonicalPath = `/hernia-surgery/${page.slug}`;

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
        name: herniaPageContent.listingLabel,
        item: `${siteConfig.url}${herniaPageContent.listingHref}`,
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
            href: herniaPageContent.listingHref,
            label: herniaPageContent.listingLabel,
          }}
        />
        <ServiceProseSection
          id={page.overview.id}
          eyebrow={page.overview.eyebrow}
          heading={page.overview.heading}
          paragraphs={[...page.overview.paragraphs]}
          tone="white"
          headingId="hernia-overview-heading"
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
          headingId="hernia-consult-heading"
        />
        <ServiceDiagnosis content={page.diagnosis} />
        <HerniaTreatmentOptions content={page.treatment} />
        {page.comparison ? (
          <>
            <ServiceProseSection
              id={page.comparison.id}
              eyebrow={page.comparison.eyebrow}
              heading={page.comparison.heading}
              paragraphs={[...page.comparison.paragraphs]}
              tone="ivory"
              headingId="hernia-comparison-heading"
            />
            {page.comparison.links && page.comparison.links.length > 0 ? (
              <Section
                tone="ivory"
                spacing="none"
                className="pb-12 md:pb-16"
                aria-label="Related reconstruction guidance"
              >
                <Container width="wide">
                  <ul className="mx-auto max-w-3xl stack-sm border-t border-border pt-6">
                    {page.comparison.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="inline-flex items-center gap-2 font-heading text-body text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                        >
                          <span>{link.label}</span>
                          <span aria-hidden>→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Container>
              </Section>
            ) : null}
          </>
        ) : null}
        {page.meshNote ? (
          <ServiceProseSection
            id={page.meshNote.id}
            eyebrow={page.meshNote.eyebrow}
            heading={page.meshNote.heading}
            paragraphs={[...page.meshNote.paragraphs]}
            tone="white"
            headingId="hernia-mesh-heading"
          />
        ) : null}
        {page.procedure ? (
          <ServiceProseSection
            id={page.procedure.id}
            eyebrow={page.procedure.eyebrow}
            heading={page.procedure.heading}
            paragraphs={[...page.procedure.paragraphs]}
            tone="white"
            headingId="hernia-procedure-heading"
          />
        ) : null}
        {page.recovery ? (
          <ServiceProseSection
            id={page.recovery.id}
            eyebrow={page.recovery.eyebrow}
            heading={page.recovery.heading}
            paragraphs={[...page.recovery.paragraphs]}
            tone="ivory"
            headingId="hernia-recovery-heading"
          />
        ) : null}
        {page.risks ? (
          <ServiceCauseList
            content={{
              id: page.risks.id,
              eyebrow: page.risks.eyebrow,
              heading: page.risks.heading,
              supportingText: page.risks.supportingText,
              items: page.risks.items,
              riskNote: page.risks.note,
            }}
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
        <HerniaRelatedTreatments content={page.related} />
        <MedicalReviewAttribution />
        <ServiceContactCta contact={contact} content={page.contactCta} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
