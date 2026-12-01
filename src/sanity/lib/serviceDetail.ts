import {
  approvedServices,
  getApprovedServiceBySlug,
  isApprovedServiceSlug,
  type ApprovedServiceSlug,
} from "@/config/services";
import { rectalProlapseServiceContent } from "@/config/services/rectalProlapse";
import { approvedSpecialities } from "@/config/specialities";
import { client } from "@/sanity/lib/client";
import {
  publishedServicesBySlugsQuery,
  serviceBySlugQuery,
} from "@/sanity/lib/queries";
import type { CloudinaryImageAsset, SanitySeo } from "@/types/sanity";

export type ServiceFaqItem = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  slug: ApprovedServiceSlug;
  title: string;
  eyebrow: string;
  summary: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
  heroImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    isFallback: boolean;
  };
  overview: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  types: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly { title: string; body: string }[];
  };
  symptoms: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly string[];
    note: string;
  };
  causes: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly { title: string; body: string }[];
    riskNote: string;
  };
  diagnosis: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    items: readonly { title: string; body: string }[];
    note: string;
  };
  treatment: {
    id: string;
    eyebrow: string;
    heading: string;
    supportingText: string;
    conservative: { title: string; body: string };
    surgicalWhen: { title: string; body: string };
    laparoscopic: { title: string; body: string };
  };
  procedure: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  recovery: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  timelyCare: {
    id: string;
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  faqs: {
    id: string;
    eyebrow: string;
    heading: string;
    items: ServiceFaqItem[];
  };
  related: {
    eyebrow: string;
    heading: string;
    supportingText: string;
  };
  contactCta: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    phoneLabel: string;
    ctaLabel: string;
    ctaHref: string;
  };
  relatedSpecialitySlug: string;
  source: "config" | "sanity";
};

type SanityServiceDoc = {
  _id: string;
  title?: string;
  slug?: string;
  summary?: string;
  overview?: string[];
  image?: CloudinaryImageAsset;
  faqs?: Array<{ question?: string; answer?: string }>;
  seo?: SanitySeo;
  relatedSpeciality?: { slug?: string; title?: string };
  published?: boolean;
};

const SERVICE_CONTENT_BY_SLUG: Record<
  ApprovedServiceSlug,
  typeof rectalProlapseServiceContent
> = {
  "rectal-prolapse-treatment": rectalProlapseServiceContent,
};

function buildFromConfig(slug: ApprovedServiceSlug): ServicePageContent {
  const approved = getApprovedServiceBySlug(slug)!;
  const content = SERVICE_CONTENT_BY_SLUG[slug];

  return {
    slug,
    title: content.title,
    eyebrow: content.eyebrow,
    summary: content.summary,
    seo: {
      metaTitle: content.seo.metaTitle,
      metaDescription: content.seo.metaDescription,
    },
    heroImage: {
      ...content.heroImage,
      isFallback: true,
    },
    overview: content.overview,
    types: content.types,
    symptoms: content.symptoms,
    causes: content.causes,
    diagnosis: content.diagnosis,
    treatment: content.treatment,
    procedure: content.procedure,
    recovery: content.recovery,
    timelyCare: content.timelyCare,
    faqs: {
      id: content.faqs.id,
      eyebrow: content.faqs.eyebrow,
      heading: content.faqs.heading,
      items: content.faqs.items.map((item) => ({
        question: item.question,
        answer: item.answer,
      })),
    },
    related: content.related,
    contactCta: content.contactCta,
    relatedSpecialitySlug: approved.relatedSpecialitySlug,
    source: "config",
  };
}

function mergeSanity(
  base: ServicePageContent,
  doc: SanityServiceDoc,
): ServicePageContent {
  const sanityFaqs =
    doc.faqs
      ?.map((faq) => ({
        question: faq.question?.trim() || "",
        answer: faq.answer?.trim() || "",
      }))
      .filter((faq) => faq.question && faq.answer) ?? [];

  const overviewParagraphs =
    doc.overview?.map((p) => p.trim()).filter(Boolean) ?? [];

  const imageUrl = doc.image?.secureUrl?.trim();

  return {
    ...base,
    title: doc.title?.trim() || base.title,
    summary: doc.summary?.trim() || base.summary,
    seo: {
      metaTitle: doc.seo?.metaTitle?.trim() || base.seo.metaTitle,
      metaDescription:
        doc.seo?.metaDescription?.trim() || base.seo.metaDescription,
    },
    overview:
      overviewParagraphs.length > 0
        ? {
            ...base.overview,
            paragraphs: overviewParagraphs,
          }
        : base.overview,
    faqs:
      sanityFaqs.length > 0
        ? {
            ...base.faqs,
            items: sanityFaqs,
          }
        : base.faqs,
    heroImage: imageUrl
      ? {
          src: imageUrl,
          alt: doc.image?.alt?.trim() || base.title,
          width: doc.image?.width || base.heroImage.width,
          height: doc.image?.height || base.heroImage.height,
          isFallback: false,
        }
      : base.heroImage,
    relatedSpecialitySlug:
      doc.relatedSpeciality?.slug?.trim() || base.relatedSpecialitySlug,
    source: "sanity",
  };
}

export function getAllApprovedServiceSlugs(): ApprovedServiceSlug[] {
  return approvedServices.map((service) => service.slug);
}

export type ServiceDirectoryCard = {
  slug: ApprovedServiceSlug;
  title: string;
  shortDescription: string;
  href: string;
  relatedSpecialityTitle?: string;
  relatedSpecialityHref?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  source: "config" | "sanity";
};

/**
 * Directory cards for `/services`.
 * Only approved, complete services appear; Sanity enriches when published.
 */
export async function getDirectoryServices(): Promise<ServiceDirectoryCard[]> {
  const specialityBySlug = new Map<string, { title: string; href: string }>(
    approvedSpecialities.map((item) => [
      item.slug,
      { title: item.title, href: item.href },
    ]),
  );

  let sanityBySlug = new Map<string, SanityServiceDoc>();
  try {
    const docs = await client.fetch<SanityServiceDoc[]>(
      publishedServicesBySlugsQuery,
      { slugs: getAllApprovedServiceSlugs() },
    );
    if (Array.isArray(docs)) {
      sanityBySlug = new Map(
        docs
          .filter((doc) => doc.slug && doc.published !== false)
          .map((doc) => [doc.slug as string, doc]),
      );
    }
  } catch {
    // Config-only directory when Sanity is unavailable.
  }

  const cards: ServiceDirectoryCard[] = [];

  for (const approved of [...approvedServices].sort(
    (a, b) => a.order - b.order,
  )) {
    const title = approved.title.trim();
    const shortDescription = approved.shortDescription.trim();
    const href = approved.href.trim();
    if (!title || !shortDescription || !href) continue;

    const page = buildFromConfig(approved.slug);
    const sanity = sanityBySlug.get(approved.slug);
    const relatedSlug =
      sanity?.relatedSpeciality?.slug?.trim() ||
      approved.relatedSpecialitySlug;
    const related = specialityBySlug.get(relatedSlug);
    const imageUrl = sanity?.image?.secureUrl?.trim();

    cards.push({
      slug: approved.slug,
      title: sanity?.title?.trim() || title,
      shortDescription: sanity?.summary?.trim() || shortDescription,
      href,
      relatedSpecialityTitle:
        sanity?.relatedSpeciality?.title?.trim() || related?.title,
      relatedSpecialityHref: related?.href,
      image: imageUrl
        ? {
            src: imageUrl,
            alt: sanity?.image?.alt?.trim() || title,
            width: sanity?.image?.width || page.heroImage.width,
            height: sanity?.image?.height || page.heroImage.height,
          }
        : {
            src: page.heroImage.src,
            alt: page.heroImage.alt,
            width: page.heroImage.width,
            height: page.heroImage.height,
          },
      source: sanity ? "sanity" : "config",
    });
  }

  return cards;
}

export async function getServicePageData(
  slug: string,
): Promise<ServicePageContent | null> {
  if (!isApprovedServiceSlug(slug)) return null;

  const base = buildFromConfig(slug);

  try {
    const doc = await client.fetch<SanityServiceDoc | null>(serviceBySlugQuery, {
      slug,
    });
    if (doc?.published) {
      return mergeSanity(base, doc);
    }
  } catch {
    // Fall back to config content when Sanity is unavailable.
  }

  return base;
}
