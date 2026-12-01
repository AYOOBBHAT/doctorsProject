import type { ColorectalTreatmentPageContent } from "./types";

import { analFissureTreatmentContent } from "./analFissureTreatment";
import { analFistulaTreatmentContent } from "./analFistulaTreatment";
import { analWartsTreatmentContent } from "./analWartsTreatment";
import { anorectalPolypsContent } from "./anorectalPolyps";
import { colorectalConditionsContent } from "./colorectalConditions";
import { constipationTreatmentContent } from "./constipationTreatment";
import { dyssynergicDefecationContent } from "./dyssynergicDefecation";
import { fecalIncontinenceTreatmentContent } from "./fecalIncontinenceTreatment";
import { inflammatoryBowelDiseaseContent } from "./inflammatoryBowelDisease";
import { pilesTreatmentContent } from "./pilesTreatment";
import { pilonidalSinusTreatmentContent } from "./pilonidalSinusTreatment";

export const colorectalTreatmentPages = [
  pilesTreatmentContent,
  analFissureTreatmentContent,
  analFistulaTreatmentContent,
  pilonidalSinusTreatmentContent,
  constipationTreatmentContent,
  fecalIncontinenceTreatmentContent,
  dyssynergicDefecationContent,
  anorectalPolypsContent,
  analWartsTreatmentContent,
  colorectalConditionsContent,
  inflammatoryBowelDiseaseContent,
] as const satisfies readonly ColorectalTreatmentPageContent[];

export function getColorectalTreatmentBySlug(
  slug: string,
): ColorectalTreatmentPageContent | undefined {
  return colorectalTreatmentPages.find((page) => page.slug === slug);
}

export function getAllColorectalTreatmentSlugs(): readonly string[] {
  return colorectalTreatmentPages.map((page) => page.slug);
}

export type ColorectalRelatedLink = {
  title: string;
  href: string;
};

/**
 * Resolves related treatment links, including the existing Rectal Prolapse page.
 */
export function resolveColorectalRelatedLinks(
  slugs: readonly string[],
): ColorectalRelatedLink[] {
  const links: ColorectalRelatedLink[] = [];

  for (const slug of slugs) {
    if (slug === "rectal-prolapse-treatment" || slug === "rectal-prolapse") {
      links.push({
        title: "Rectal Prolapse",
        href: "/services/rectal-prolapse-treatment",
      });
      continue;
    }

    const page = getColorectalTreatmentBySlug(slug);
    if (page) {
      links.push({
        title: page.directoryTitle,
        href: `/colorectal-surgery/${page.slug}`,
      });
    }
  }

  return links.slice(0, 3);
}

export type { ColorectalTreatmentPageContent } from "./types";
export {
  colorectalSharedImages,
  defaultColorectalContactCta,
} from "./types";