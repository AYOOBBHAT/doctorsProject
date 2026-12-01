import { getServicesForSpeciality } from "@/config/services";
import type { SpecialityProcedureItem } from "@/lib/specialityProcedures";

/**
 * Attach service-page links/descriptions to matching procedure titles, and
 * append any related approved services that are missing from the list so they
 * stay visible even when Sanity procedure lists omit them.
 */
export function enrichProceduresWithServices(
  specialitySlug: string,
  procedures: SpecialityProcedureItem[],
): SpecialityProcedureItem[] {
  const services = getServicesForSpeciality(specialitySlug);
  if (!services.length) return procedures;

  const byTitle = new Map(
    services.map((service) => [service.title.toLowerCase(), service]),
  );

  const enriched = procedures.map((procedure) => {
    const match = byTitle.get(procedure.title.trim().toLowerCase());
    if (!match) return procedure;
    return {
      ...procedure,
      href: match.href,
      description: match.shortDescription,
    };
  });

  const presentTitles = new Set(
    enriched.map((item) => item.title.trim().toLowerCase()),
  );

  for (const service of services) {
    if (presentTitles.has(service.title.toLowerCase())) continue;
    enriched.push({
      title: service.title,
      subprocedures: [],
      href: service.href,
      description: service.shortDescription,
    });
  }

  return enriched;
}
