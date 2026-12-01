import { approvedSpecialities } from "@/config/specialities";
import { enrichProceduresWithServices } from "@/lib/enrichProceduresWithServices";
import {
  normalizeSpecialityProcedures,
  type SpecialityProcedureItem,
} from "@/lib/specialityProcedures";
import { client } from "@/sanity/lib/client";
import {
  doctorsBySpecialityIdQuery,
  faqsBySpecialitySlugQuery,
  specialityBySlugQuery,
} from "@/sanity/lib/queries";
import type { Doctor, Faq, Speciality } from "@/types/sanity";

export type ApprovedSpecialitySlug =
  (typeof approvedSpecialities)[number]["slug"];

export type SpecialityPageDoctor = Pick<
  Doctor,
  "_id" | "name" | "slug" | "professionalTitle" | "shortBio" | "portrait"
>;

export type SpecialityDisplayImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  isFallback: boolean;
};

export type SpecialityPageData = {
  slug: string;
  title: string;
  summary: string | null;
  description: Speciality["description"] | null;
  image: Speciality["image"] | null;
  displayImage: SpecialityDisplayImage;
  procedures: SpecialityProcedureItem[];
  seo: Speciality["seo"] | null;
  source: "sanity" | "approved-fallback";
  specialityId: string | null;
  doctors: SpecialityPageDoctor[];
  faqs: Faq[];
};

function resolveDisplayImage(
  title: string,
  approved: (typeof approvedSpecialities)[number],
  image: Speciality["image"] | null | undefined,
): SpecialityDisplayImage {
  const cloudinaryUrl = image?.secureUrl?.trim();
  if (cloudinaryUrl) {
    return {
      src: cloudinaryUrl,
      alt: image?.alt?.trim() || `${title} — illustrative image`,
      width: image?.width || 1200,
      height: image?.height || 1500,
      isFallback: false,
    };
  }

  return {
    ...approved.fallbackImage,
    isFallback: true,
  };
}

const approvedSlugSet = new Set(
  approvedSpecialities.map((item) => item.slug),
);

export function isApprovedSpecialitySlug(
  slug: string,
): slug is ApprovedSpecialitySlug {
  return approvedSlugSet.has(slug as ApprovedSpecialitySlug);
}

export function getApprovedSpecialityBySlug(slug: string) {
  return approvedSpecialities.find((item) => item.slug === slug) ?? null;
}

export async function getPublishedSpecialityBySlug(
  slug: string,
): Promise<Speciality | null> {
  try {
    const document = await client.fetch<Speciality | null>(
      specialityBySlugQuery,
      { slug },
    );
    return document?._id ? document : null;
  } catch {
    return null;
  }
}

export async function getPublishedFaqsForSpeciality(
  slug: string,
): Promise<Faq[]> {
  try {
    const documents = await client.fetch<Faq[]>(faqsBySpecialitySlugQuery, {
      slug,
    });
    return Array.isArray(documents) ? documents : [];
  } catch {
    return [];
  }
}

export async function getDoctorsForSpeciality(
  specialityId: string,
): Promise<SpecialityPageDoctor[]> {
  try {
    const documents = await client.fetch<SpecialityPageDoctor[]>(
      doctorsBySpecialityIdQuery,
      { specialityId },
    );
    return Array.isArray(documents) ? documents : [];
  } catch {
    return [];
  }
}

/**
 * Resolve detail-page data for an approved slug.
 * Uses published Sanity content when present; otherwise approved title only.
 */
export async function getSpecialityPageData(
  slug: string,
): Promise<SpecialityPageData | null> {
  if (!isApprovedSpecialitySlug(slug)) {
    return null;
  }

  const approved = getApprovedSpecialityBySlug(slug)!;
  const document = await getPublishedSpecialityBySlug(slug);

  if (!document?._id) {
    return {
      slug,
      title: approved.title,
      summary: null,
      description: null,
      image: null,
      displayImage: resolveDisplayImage(approved.title, approved, null),
      procedures: enrichProceduresWithServices(slug, [
        ...approved.defaultProcedures,
      ]),
      seo: null,
      source: "approved-fallback",
      specialityId: null,
      doctors: [],
      faqs: [],
    };
  }

  const [doctors, faqs] = await Promise.all([
    getDoctorsForSpeciality(document._id),
    getPublishedFaqsForSpeciality(slug),
  ]);

  const fromSanity = normalizeSpecialityProcedures(document.procedures);
  const procedures = enrichProceduresWithServices(
    slug,
    fromSanity.length > 0 ? fromSanity : [...approved.defaultProcedures],
  );

  const title = document.title?.trim() || approved.title;

  return {
    slug,
    title,
    summary: document.summary?.trim() || null,
    description: document.description ?? null,
    image: document.image ?? null,
    displayImage: resolveDisplayImage(title, approved, document.image),
    procedures,
    seo: document.seo ?? null,
    source: "sanity",
    specialityId: document._id,
    doctors,
    faqs,
  };
}

export function getAllApprovedSpecialitySlugs(): ApprovedSpecialitySlug[] {
  return approvedSpecialities.map((item) => item.slug);
}
