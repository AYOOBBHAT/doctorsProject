/**
 * Normalise speciality procedures from Sanity (structured or legacy strings)
 * into a stable display shape with optional nested procedures.
 */

export type SpecialityProcedureItem = {
  title: string;
  subprocedures: string[];
  /** Optional link to a dedicated service page. */
  href?: string;
  /** Optional short description shown on linked treatment cards. */
  description?: string;
};

type LegacyOrStructuredProcedure =
  | string
  | {
      _key?: string;
      _type?: string;
      title?: string;
      subprocedures?: Array<string | { title?: string } | null> | null;
    }
  | null
  | undefined;

function readChildTitle(value: string | { title?: string } | null): string | null {
  if (typeof value === "string") {
    const title = value.trim();
    return title || null;
  }
  if (value && typeof value === "object") {
    const title = value.title?.trim();
    return title || null;
  }
  return null;
}

export function normalizeSpecialityProcedures(
  raw: LegacyOrStructuredProcedure[] | null | undefined,
): SpecialityProcedureItem[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return [];
  }

  const items: SpecialityProcedureItem[] = [];

  for (const entry of raw) {
    if (typeof entry === "string") {
      const title = entry.trim();
      if (title) {
        items.push({ title, subprocedures: [] });
      }
      continue;
    }

    if (!entry || typeof entry !== "object") {
      continue;
    }

    const title = entry.title?.trim();
    if (!title) {
      continue;
    }

    const subprocedures =
      entry.subprocedures
        ?.map(readChildTitle)
        .filter((value): value is string => Boolean(value)) ?? [];

    items.push({ title, subprocedures });
  }

  return items;
}
