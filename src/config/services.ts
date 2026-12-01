/**
 * Approved public service pages.
 * Only listed routes are generated; content defaults live in per-service configs.
 */
export type ApprovedService = {
  key: string;
  title: string;
  slug: string;
  href: string;
  /** Short patient-facing blurb for cards and listings. */
  shortDescription: string;
  /** Related speciality slug for internal linking. */
  relatedSpecialitySlug: string;
  order: number;
};

export const approvedServices = [
  {
    key: "rectal-prolapse-treatment",
    title: "Rectal Prolapse Treatment",
    slug: "rectal-prolapse-treatment",
    href: "/services/rectal-prolapse-treatment",
    shortDescription:
      "Assessment and care for rectal prolapse, including laparoscopic rectopexy when surgery is appropriate.",
    relatedSpecialitySlug: "minimally-invasive-proctology-surgeries",
    order: 1,
  },
] as const satisfies readonly ApprovedService[];

export type ApprovedServiceSlug = (typeof approvedServices)[number]["slug"];

export function isApprovedServiceSlug(slug: string): slug is ApprovedServiceSlug {
  return approvedServices.some((service) => service.slug === slug);
}

export function getApprovedServiceBySlug(slug: string) {
  return approvedServices.find((service) => service.slug === slug);
}

export function getServicesForSpeciality(specialitySlug: string) {
  return approvedServices.filter(
    (service) => service.relatedSpecialitySlug === specialitySlug,
  );
}
