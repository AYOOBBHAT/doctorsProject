import type { HerniaTreatmentPageContent } from "./types";

import { abdominalWallReconstructionContent } from "./abdominalWallReconstruction";
import { complexRecurrentHerniaContent } from "./complexRecurrentHernia";
import { femoralHerniaContent } from "./femoralHernia";
import { hiatusHiatalHerniaContent } from "./hiatusHiatalHernia";
import { incisionalHerniaContent } from "./incisionalHernia";
import { inguinalHerniaContent } from "./inguinalHernia";
import { laparoscopicHerniaSurgeryContent } from "./laparoscopicHerniaSurgery";
import { umbilicalHerniaContent } from "./umbilicalHernia";
import { ventralHerniaContent } from "./ventralHernia";

export const herniaTreatmentPages = [
  laparoscopicHerniaSurgeryContent,
  umbilicalHerniaContent,
  inguinalHerniaContent,
  complexRecurrentHerniaContent,
  hiatusHiatalHerniaContent,
  incisionalHerniaContent,
  femoralHerniaContent,
  ventralHerniaContent,
  abdominalWallReconstructionContent,
] as const satisfies readonly HerniaTreatmentPageContent[];

export function getHerniaTreatmentBySlug(
  slug: string,
): HerniaTreatmentPageContent | undefined {
  return herniaTreatmentPages.find((page) => page.slug === slug);
}

export function getAllHerniaTreatmentSlugs(): readonly string[] {
  return herniaTreatmentPages.map((page) => page.slug);
}

export type HerniaRelatedLink = {
  title: string;
  href: string;
};

/**
 * Resolves related links, including existing speciality pages for
 * hiatus hernia surgery and abdominal wall reconstruction.
 */
export function resolveHerniaRelatedLinks(
  slugs: readonly string[],
): HerniaRelatedLink[] {
  const links: HerniaRelatedLink[] = [];

  for (const slug of slugs) {
    if (slug === "hernia-hub" || slug === "hernia-surgery") {
      links.push({
        title: "Hernia Surgery",
        href: "/hernia-surgery",
      });
      continue;
    }

    if (
      slug === "laparoscopic-surgery-hub" ||
      slug === "laparoscopic-surgery"
    ) {
      links.push({
        title: "Laparoscopic Surgery",
        href: "/laparoscopic-surgery",
      });
      continue;
    }

    if (slug === "acid-reflux-surgery") {
      links.push({
        title: "Laparoscopic Acid-Reflux Surgery",
        href: "/laparoscopic-surgery/acid-reflux-surgery",
      });
      continue;
    }

    if (
      slug === "laparoscopic-hiatus-hernia-surgery" ||
      slug === "hiatus-hernia-speciality" ||
      slug === "hiatus-hiatal-hernia"
    ) {
      links.push({
        title: "Hiatus / Hiatal Hernia",
        href: "/hernia-surgery/hiatus-hiatal-hernia",
      });
      continue;
    }

    if (
      slug === "abdominal-wall-reconstruction-speciality" ||
      slug === "awr-speciality"
    ) {
      links.push({
        title: "Laparoscopic Abdominal Wall Reconstruction",
        href: "/hernia-surgery/abdominal-wall-reconstruction",
      });
      continue;
    }

    const page = getHerniaTreatmentBySlug(slug);
    if (page) {
      links.push({
        title: page.directoryTitle,
        href: `/hernia-surgery/${page.slug}`,
      });
    }
  }

  return links.slice(0, 6);
}

export type { HerniaTreatmentPageContent } from "./types";
export { defaultHerniaContactCta, herniaSharedImages } from "./types";
