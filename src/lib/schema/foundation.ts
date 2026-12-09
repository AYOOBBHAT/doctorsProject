import { doctorIntroContent } from "@/config/doctorIntro";
import { siteConfig, type ClinicPlace } from "@/config/site";

/**
 * Stable absolute @id values for the foundation entity graph.
 * Keep these identical on homepage and About so references stay consistent.
 */
export function getFoundationSchemaIds(baseUrl: string = siteConfig.url) {
  const base = baseUrl.replace(/\/$/, "");
  return {
    organization: `${base}/#organization`,
    physician: `${base}/#physician`,
    website: `${base}/#website`,
  } as const;
}

export type FoundationSchemaOptions = {
  /**
   * Absolute or site-relative portrait URL when a published Sanity image exists.
   * Falls back to the verified local doctor portrait asset.
   */
  physicianImageUrl?: string | null;
  /**
   * Published doctor biography (e.g. Sanity shortBio).
   * Omitted from JSON-LD when empty — never invent copy here.
   */
  physicianDescription?: string | null;
};

function toAbsoluteUrl(pathOrUrl: string, base: string): string {
  const value = pathOrUrl.trim();
  if (!value) return `${base}${doctorIntroContent.fallbackPortrait.src}`;
  if (/^https?:\/\//i.test(value)) return value;
  return `${base}${value.startsWith("/") ? value : `/${value}`}`;
}

/**
 * Consultation Place name for schema — venue label, not doctor ownership.
 * Prefer building/clinic names over generic schedule badges.
 */
function consultationPlaceName(place: ClinicPlace): string {
  if (place.id === "shalteng-consultation") {
    return "GR Complex, Shalteng Chowk";
  }
  if (place.locationName?.trim() && place.id !== "noora-hospital") {
    return place.locationName.trim();
  }
  if (place.id === "noora-hospital") {
    return place.label;
  }
  return place.locationName?.trim() || place.label;
}

/**
 * PostalAddress fragments derived from verified ClinicPlace.address strings.
 * No invented coordinates or ownership claims.
 */
function consultationPostalAddress(
  place: ClinicPlace,
): Record<string, string> | null {
  switch (place.id) {
    case "noora-hospital":
      return {
        "@type": "PostalAddress",
        streetAddress: "HMT, Umerabad, Zainakote",
        addressLocality: "Srinagar",
        addressRegion: "Jammu and Kashmir",
        postalCode: "190012",
        addressCountry: "IN",
      };
    case "shalteng-consultation":
      return {
        "@type": "PostalAddress",
        streetAddress:
          "GR Complex, Iqbal Colony, Shalteng Chowk, near HP Gas Agency, opposite Madina Carpet",
        addressLocality: "Srinagar",
        addressRegion: "Jammu and Kashmir",
        postalCode: "190012",
        addressCountry: "IN",
      };
    case "bilals-health-hub-handwara":
      return {
        "@type": "PostalAddress",
        streetAddress:
          "Shop No. 4, Banday Mohalla, near Sun Rise Public School (Old Gate GMC Handwara)",
        addressLocality: "Handwara",
        addressRegion: "Jammu and Kashmir",
        postalCode: "193221",
        addressCountry: "IN",
      };
    default:
      return null;
  }
}

/**
 * Place nodes for Physician.workLocation.
 * Venues are consultation locations only — not owned hospitals or branches.
 */
function buildConsultationWorkLocations(
  base: string,
): Record<string, unknown>[] {
  return siteConfig.contact.locations.flatMap((place) => {
    const address = consultationPostalAddress(place);
    if (!address) return [];

    const node: Record<string, unknown> = {
      "@type": "Place",
      "@id": `${base}/#place-${place.id}`,
      name: consultationPlaceName(place),
      description:
        "Consultation location for Dr. Imran Abdullah Khan. Not owned by The Surgeon House.",
      address,
    };

    const mapsUrl = place.mapsUrl?.trim();
    if (mapsUrl) {
      node.url = mapsUrl;
    }

    return [node];
  });
}

/**
 * Institutions from published qualifications / training only.
 * Uses EducationalOrganization / CollegeOrUniversity — not MedicalOrganization,
 * Hospital, or invented credential entities.
 * medicalSpecialty is omitted: Schema.org expects MedicalSpecialty, not free text.
 */
function buildPublishedAlumniOf(): Record<string, unknown>[] {
  return [
    {
      "@type": "CollegeOrUniversity",
      name: "Government Medical College, Srinagar",
    },
    {
      "@type": "EducationalOrganization",
      name: "GEM Hospital and Research Centre, Coimbatore",
    },
  ];
}

/**
 * Organization + Physician + WebSite graph for `/` and `/about` only.
 * Contact and naming come from siteConfig — no hospital ownership claims.
 */
export function buildFoundationSchemaGraph(
  options: FoundationSchemaOptions = {},
): Record<string, unknown> {
  const base = siteConfig.url;
  const ids = getFoundationSchemaIds(base);
  const logoUrl = `${base}/images/brand/logo-mark.png`;
  const physicianImageUrl = toAbsoluteUrl(
    options.physicianImageUrl?.trim() ||
      doctorIntroContent.fallbackPortrait.src,
    base,
  );

  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: siteConfig.contact.phoneTel,
  };

  const email = siteConfig.contact.email?.trim();
  if (email) {
    contactPoint.email = email;
  }

  const workLocations = buildConsultationWorkLocations(base);

  const physician: Record<string, unknown> = {
    "@type": "Physician",
    "@id": ids.physician,
    name: siteConfig.doctorName,
    url: `${base}/about`,
    image: physicianImageUrl,
    telephone: siteConfig.contact.phoneTel,
    worksFor: {
      "@id": ids.organization,
    },
    alumniOf: buildPublishedAlumniOf(),
  };

  const description = options.physicianDescription?.trim();
  if (description) {
    physician.description = description;
  }

  if (workLocations.length > 0) {
    physician.workLocation = workLocations.map((place) => ({
      "@id": place["@id"],
    }));
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: siteConfig.name,
        url: base,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        contactPoint,
      },
      physician,
      ...workLocations,
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: base,
        name: siteConfig.name,
        publisher: {
          "@id": ids.organization,
        },
      },
    ],
  };
}
