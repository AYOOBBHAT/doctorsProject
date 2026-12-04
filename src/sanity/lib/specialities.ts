import { approvedSpecialities } from "@/config/specialities";
import { client } from "@/sanity/lib/client";
import { specialitiesQuery } from "@/sanity/lib/queries";
import type { CloudinaryImageAsset, SanitySlug, Speciality } from "@/types/sanity";

export type SpecialityDisplayImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** True when using local fallback rather than a published Cloudinary asset. */
  isFallback: boolean;
};

export type HomepageSpecialityCard = {
  key: string;
  title: string;
  summary: string;
  summaryIsDraft: boolean;
  slug?: SanitySlug;
  image?: CloudinaryImageAsset;
  displayImage: SpecialityDisplayImage;
  href: string;
  detailRouteAvailable: true;
  order: number;
  source: "sanity" | "fallback";
};

function normalise(value: string): string {
  return value.trim().toLowerCase();
}

function matchesApproved(
  document: Speciality,
  matchTokens: readonly string[],
  approvedSlug: string,
): boolean {
  const slug = document.slug?.current ? normalise(document.slug.current) : "";
  const title = document.title ? normalise(document.title) : "";

  // Exact slug only — avoids "laparoscopic-surgery" claiming
  // "laparoscopic-hiatus-hernia-surgery" via substring/token overlap.
  if (slug === approvedSlug) {
    return true;
  }

  return matchTokens.some((token) => {
    const needle = normalise(token);
    if (!needle) return false;
    return slug.includes(needle) || title.includes(needle);
  });
}

export async function getPublishedSpecialities(): Promise<Speciality[]> {
  try {
    const documents = await client.fetch<Speciality[]>(specialitiesQuery);
    return Array.isArray(documents) ? documents : [];
  } catch {
    return [];
  }
}

/**
 * Resolve the four approved homepage specialities.
 * Prefers matching Sanity documents (ordered by schema `order`, then title).
 * Missing documents become clearly marked fallback cards.
 */
export async function getHomepageSpecialities(): Promise<
  HomepageSpecialityCard[]
> {
  const documents = await getPublishedSpecialities();
  const usedIds = new Set<string>();

  const cards = approvedSpecialities.map((approved) => {
    const match = documents.find((document) => {
      if (!document._id || usedIds.has(document._id)) return false;
      return matchesApproved(document, approved.match, approved.slug);
    });

    if (match?._id) {
      usedIds.add(match._id);
    }

    const summary = match?.summary?.trim();
    const cloudinaryUrl = match?.image?.secureUrl?.trim();
    const displayImage: SpecialityDisplayImage = cloudinaryUrl
      ? {
          src: cloudinaryUrl,
          alt:
            match?.image?.alt?.trim() ||
            `${match?.title?.trim() || approved.title} — illustrative image`,
          width: match?.image?.width || 1200,
          height: match?.image?.height || 900,
          isFallback: false,
        }
      : {
          ...approved.fallbackImage,
          isFallback: true,
        };

    return {
      key: approved.key,
      // Prefer the approved website label so renames (e.g. Laser Proctology)
      // stay consistent even when Sanity still has an older title.
      title: approved.title,
      summary: summary || approved.draftSummary,
      summaryIsDraft: !summary,
      slug: match?.slug ?? { current: approved.slug },
      image: match?.image,
      displayImage,
      href: approved.href,
      detailRouteAvailable: true as const,
      order: typeof match?.order === "number" ? match.order : approved.order,
      source: match ? ("sanity" as const) : ("fallback" as const),
    };
  });

  return cards.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
