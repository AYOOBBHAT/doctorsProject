import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteShell } from "@/components/layout/SiteShell";
import { MedicalReviewAttribution } from "@/components/medical/MedicalReviewAttribution";
import { SpecialityRelatedServices } from "@/components/service/SpecialityRelatedServices";
import { SpecialityContactCta } from "@/components/speciality/SpecialityContactCta";
import { SpecialityDoctor } from "@/components/speciality/SpecialityDoctor";
import { SpecialityFaqs } from "@/components/speciality/SpecialityFaqs";
import { SpecialityHero } from "@/components/speciality/SpecialityHero";
import { SpecialityOverview } from "@/components/speciality/SpecialityOverview";
import { SpecialityProcedures } from "@/components/speciality/SpecialityProcedures";
import { siteConfig } from "@/config/site";
import {
  metadataBrandedTitle,
  metadataDocumentTitle,
} from "@/lib/seo/metadataTitle";
import {
  getAllApprovedSpecialitySlugs,
  getSpecialityPageData,
  isApprovedSpecialitySlug,
} from "@/sanity/lib/specialityDetail";
import { getPublicContactDetails } from "@/sanity/lib/siteSettings";

type SpecialityPageProps = {
  params: Promise<{ slug: string }>;
};

/** Only approved speciality slugs are valid routes. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllApprovedSpecialitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SpecialityPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isApprovedSpecialitySlug(slug)) {
    return {
      title: "Speciality not found",
      robots: { index: false, follow: false },
    };
  }

  const data = await getSpecialityPageData(slug);
  if (!data) {
    return {
      title: "Speciality not found",
      robots: { index: false, follow: false },
    };
  }

  const rawTitle = data.seo?.metaTitle?.trim() || data.title;
  const title = metadataDocumentTitle(rawTitle);
  const brandedTitle = metadataBrandedTitle(rawTitle);
  const description =
    data.seo?.metaDescription?.trim() ||
    data.summary ||
    `${data.title} at ${siteConfig.name}, representing ${siteConfig.doctorName}.`;
  const canonicalPath = `/specialities/${data.slug}`;
  const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
  const ogImage = data.image?.secureUrl;
  /** Placeholder approved-fallback specialities stay crawlable but not indexed. */
  const isPlaceholder = data.source === "approved-fallback";

  return {
    title,
    description,
    ...(isPlaceholder ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: brandedTitle,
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
                width: data.image?.width,
                height: data.image?.height,
                alt: data.image?.alt?.trim() || data.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: brandedTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

/**
 * Surgical speciality detail — Step 6.2.
 * One dynamic route for all approved speciality slugs.
 */
export default async function SpecialityDetailPage({
  params,
}: SpecialityPageProps) {
  const { slug } = await params;

  if (!isApprovedSpecialitySlug(slug)) {
    notFound();
  }

  const [speciality, contact] = await Promise.all([
    getSpecialityPageData(slug),
    getPublicContactDetails(),
  ]);

  if (!speciality) {
    notFound();
  }

  const showDoctorEmpty =
    speciality.source === "sanity" && speciality.doctors.length === 0;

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
        name: "All specialities",
        item: `${siteConfig.url}/specialities`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: speciality.title,
        item: `${siteConfig.url}/specialities/${speciality.slug}`,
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
        <SpecialityHero speciality={speciality} contact={contact} />
        <SpecialityOverview speciality={speciality} />
        <SpecialityProcedures procedures={speciality.procedures} />
        <SpecialityRelatedServices specialitySlug={speciality.slug} />
        <SpecialityDoctor
          doctors={speciality.doctors}
          showEmptyState={showDoctorEmpty}
        />
        <SpecialityFaqs faqs={speciality.faqs} />
        <MedicalReviewAttribution />
        <SpecialityContactCta contact={contact} />
      </main>
      <SiteFooter contact={contact} />
    </SiteShell>
  );
}
