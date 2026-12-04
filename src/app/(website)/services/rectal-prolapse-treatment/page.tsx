import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
import { ServiceRelated } from "@/components/service/ServiceRelated";
import { ServiceSymptomList } from "@/components/service/ServiceSymptomList";
import { ServiceTreatment } from "@/components/service/ServiceTreatment";
import { ServiceTypes } from "@/components/service/ServiceTypes";
import { siteConfig } from "@/config/site";
import { getServicePageData } from "@/sanity/lib/serviceDetail";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

const SERVICE_SLUG = "rectal-prolapse-treatment";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getServicePageData(SERVICE_SLUG);
  if (!data) {
    return {
      title: "Service not found",
      robots: { index: false, follow: false },
    };
  }

  const title = data.seo.metaTitle;
  const description = data.seo.metaDescription;
  const canonicalPath = `/services/${data.slug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
  const ogImage = data.heroImage.isFallback ? undefined : data.heroImage.src;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_IN",
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: data.heroImage.width,
                height: data.heroImage.height,
                alt: data.heroImage.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function RectalProlapseTreatmentPage() {
  const [service, contact] = await Promise.all([
    getServicePageData(SERVICE_SLUG),
    getPublicContactDetails(),
  ]);

  if (!service) {
    notFound();
  }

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
        name: "Colorectal Surgery",
        item: `${siteConfig.url}/colorectal-surgery`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteConfig.url}/services/${service.slug}`,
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
        <ServiceHero service={service} contact={contact} />
        <ServiceProseSection
          id={service.overview.id}
          eyebrow={service.overview.eyebrow}
          heading={service.overview.heading}
          paragraphs={service.overview.paragraphs}
          tone="white"
          headingId="service-overview-heading"
        />
        <ServiceTypes content={service.types} />
        <ServiceSymptomList content={service.symptoms} />
        <ServiceCauseList content={service.causes} />
        <ServiceDiagnosis content={service.diagnosis} />
        <ServiceTreatment content={service.treatment} />
        <ServiceProseSection
          id={service.procedure.id}
          eyebrow={service.procedure.eyebrow}
          heading={service.procedure.heading}
          paragraphs={service.procedure.paragraphs}
          tone="white"
          headingId="service-procedure-heading"
        />
        <ServiceProseSection
          id={service.recovery.id}
          eyebrow={service.recovery.eyebrow}
          heading={service.recovery.heading}
          paragraphs={service.recovery.paragraphs}
          tone="ivory"
          headingId="service-recovery-heading"
        />
        <ServiceProseSection
          id={service.timelyCare.id}
          eyebrow={service.timelyCare.eyebrow}
          heading={service.timelyCare.heading}
          paragraphs={service.timelyCare.paragraphs}
          tone="white"
          headingId="service-timely-heading"
        />
        <ServiceFaqs content={service.faqs} />
        <ServiceRelated
          content={service.related}
          relatedSpecialitySlug={service.relatedSpecialitySlug}
        />
        <MedicalReviewAttribution />
        <ServiceContactCta contact={contact} content={service.contactCta} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
