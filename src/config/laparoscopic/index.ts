import type { LaparoscopicTreatmentPageContent } from "./types";

import { achalasiaCardiaContent } from "./achalasiaCardia";
import { acidRefluxSurgeryContent } from "./acidRefluxSurgery";
import { bariatricSurgeryContent } from "./bariatricSurgery";
import { gallbladderStoneSurgeryContent } from "./gallbladderStoneSurgery";
import { giCancerSurgeryContent } from "./giCancerSurgery";
import { hpbSurgeryContent } from "./hpbSurgery";
import { laparoscopicAppendectomyContent } from "./laparoscopicAppendectomy";

export const laparoscopicTreatmentPages = [
  laparoscopicAppendectomyContent,
  gallbladderStoneSurgeryContent,
  acidRefluxSurgeryContent,
  hpbSurgeryContent,
  bariatricSurgeryContent,
  giCancerSurgeryContent,
  achalasiaCardiaContent,
] as const satisfies readonly LaparoscopicTreatmentPageContent[];

export function getLaparoscopicTreatmentBySlug(
  slug: string,
): LaparoscopicTreatmentPageContent | undefined {
  return laparoscopicTreatmentPages.find((page) => page.slug === slug);
}

export function getAllLaparoscopicTreatmentSlugs(): readonly string[] {
  return laparoscopicTreatmentPages.map((page) => page.slug);
}

export type LaparoscopicRelatedLink = {
  title: string;
  href: string;
};

/**
 * Resolves related treatment links, including the existing
 * Laparoscopic Hiatus Hernia Surgery speciality page.
 */
export function resolveLaparoscopicRelatedLinks(
  slugs: readonly string[],
): LaparoscopicRelatedLink[] {
  const links: LaparoscopicRelatedLink[] = [];

  for (const slug of slugs) {
    if (
      slug === "laparoscopic-hiatus-hernia-surgery" ||
      slug === "hiatus-hernia" ||
      slug === "hiatus-hiatal-hernia"
    ) {
      links.push({
        title: "Hiatus / Hiatal Hernia",
        href: "/hernia-surgery/hiatus-hiatal-hernia",
      });
      continue;
    }

    const page = getLaparoscopicTreatmentBySlug(slug);
    if (page) {
      links.push({
        title: page.directoryTitle,
        href: `/laparoscopic-surgery/${page.slug}`,
      });
    }
  }

  return links.slice(0, 3);
}

export type { LaparoscopicTreatmentPageContent } from "./types";
export {
  defaultLaparoscopicContactCta,
  laparoscopicSharedImages,
} from "./types";
