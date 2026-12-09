/**
 * Helpers for presenting doctor credentials on About.
 * Classification uses published experience wording only — never invents roles.
 */

const FORMER_ROLE_PREFIX = /^ex\b[\s.,:-]*/i;

export function cleanCredentialList(values?: string[]): string[] {
  if (!values?.length) return [];
  return values.map((item) => item.trim()).filter(Boolean);
}

/** First experience entry is treated as the summary chip (e.g. years). */
export function splitExperienceEntries(experience: string[]): {
  highlight?: string;
  roles: string[];
} {
  if (experience.length === 0) return { roles: [] };
  if (experience.length === 1) {
    // Single entry may be either a summary or a role — keep as highlight only
    // when it looks like a tenure summary, otherwise treat as a role.
    const only = experience[0];
    if (/\byears?\b/i.test(only) && !/\bhospital\b|\bconsultant\b/i.test(only)) {
      return { highlight: only, roles: [] };
    }
    return { roles: [only] };
  }
  return { highlight: experience[0], roles: experience.slice(1) };
}

export function isFormerExperienceRole(role: string): boolean {
  return FORMER_ROLE_PREFIX.test(role.trim());
}

export function splitExperienceRoles(roles: string[]): {
  current: string[];
  former: string[];
} {
  const current: string[] = [];
  const former: string[] = [];
  for (const role of roles) {
    if (isFormerExperienceRole(role)) former.push(role);
    else current.push(role);
  }
  return { current, former };
}

/** Leading institution label before the first comma. */
function institutionLabel(affiliation: string): string {
  return affiliation.split(",")[0]?.trim() || affiliation.trim();
}

function roleMentionsInstitution(role: string, institution: string): boolean {
  const roleLower = role.toLowerCase();
  const label = institution.toLowerCase();
  if (label.length >= 4 && roleLower.includes(label)) return true;

  const tokens = label
    .split(/\s+/)
    .map((token) => token.replace(/[^a-z0-9]/gi, ""))
    .filter((token) => token.length >= 4);

  return tokens.some((token) => roleLower.includes(token));
}

/**
 * Split affiliations using experience role wording (Ex … = former).
 * Unmatched affiliations stay uncategorised — never invent currency.
 */
export function classifyAffiliations(
  affiliations: string[],
  currentRoles: string[],
  formerRoles: string[],
): {
  current: string[];
  former: string[];
  unspecified: string[];
} {
  const current: string[] = [];
  const former: string[] = [];
  const unspecified: string[] = [];

  for (const affiliation of affiliations) {
    const label = institutionLabel(affiliation);
    const inFormer = formerRoles.some((role) =>
      roleMentionsInstitution(role, label),
    );
    const inCurrent = currentRoles.some((role) =>
      roleMentionsInstitution(role, label),
    );

    if (inFormer && !inCurrent) former.push(affiliation);
    else if (inCurrent) current.push(affiliation);
    else unspecified.push(affiliation);
  }

  return { current, former, unspecified };
}
