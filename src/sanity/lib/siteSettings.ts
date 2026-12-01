import { siteConfig } from "@/config/site";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import type { SanitySocialLink, SiteSettings } from "@/types/sanity";

export type PublicContactDetails = {
  phoneDisplay: string;
  phoneTel: string;
  email?: string;
  /** Official Google Business Profile listing name for the location. */
  locationName?: string;
  address?: string;
  mapsUrl?: string;
  mapsEmbedUrl?: string;
  socialLinks: Array<{ platform: string; url: string; label: string }>;
  whatsappEnabled: boolean;
  siteName: string;
  tagline: string;
  descriptor: string;
};

const PLATFORM_LABELS: Record<string, string> = {
  website: "Website",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  instagram: "Instagram",
  facebook: "Facebook",
  x: "X",
};

/** Digits-only tel: href; preserves a leading +. */
export function toTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  if (!cleaned) return "";
  const normalized = cleaned.startsWith("+")
    ? `+${cleaned.slice(1).replace(/\D/g, "")}`
    : cleaned.replace(/\D/g, "");
  return normalized ? `tel:${normalized}` : "";
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function sanitizeSocialLinks(
  links: SanitySocialLink[] | undefined,
): PublicContactDetails["socialLinks"] {
  if (!links?.length) return [];

  const seen = new Set<string>();
  const result: PublicContactDetails["socialLinks"] = [];

  for (const link of links) {
    const url = link.url?.trim();
    const platform = link.platform?.trim();
    if (!url || !platform || !isHttpUrl(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    result.push({
      platform,
      url,
      label: PLATFORM_LABELS[platform] ?? platform,
    });
  }

  return result;
}

/**
 * Merge published Site Settings with verified project contact defaults.
 * Never invents email, WhatsApp or social profiles.
 * Location falls back to verified Google Business Profile values in siteConfig.
 */
export function resolvePublicContact(
  settings: SiteSettings | null,
): PublicContactDetails {
  const sanityPhone = settings?.contactPhone?.trim();
  const phoneDisplay = sanityPhone || siteConfig.contact.phoneDisplay;
  const phoneTel =
    toTelHref(phoneDisplay).replace(/^tel:/, "") ||
    siteConfig.contact.phoneTel;

  const emailRaw = settings?.contactEmail?.trim();
  const emailFromSanity = emailRaw && isEmail(emailRaw) ? emailRaw : undefined;
  const emailFallback =
    siteConfig.contact.email && isEmail(siteConfig.contact.email)
      ? siteConfig.contact.email
      : undefined;
  const email = emailFromSanity || emailFallback;

  const addressRaw = settings?.address?.trim();
  const address = addressRaw || siteConfig.contact.address || undefined;

  const mapsUrlRaw = settings?.mapsUrl?.trim();
  const mapsUrl =
    (mapsUrlRaw && isHttpUrl(mapsUrlRaw) ? mapsUrlRaw : undefined) ||
    siteConfig.contact.mapsUrl ||
    undefined;

  const locationName =
    siteConfig.contact.locationName || siteConfig.doctorName || undefined;

  const mapsEmbedUrl = siteConfig.contact.mapsEmbedUrl || undefined;

  return {
    phoneDisplay,
    phoneTel: phoneTel.startsWith("+") ? phoneTel : `+${phoneTel}`,
    email,
    locationName,
    address,
    mapsUrl,
    mapsEmbedUrl,
    socialLinks: sanitizeSocialLinks(settings?.socialLinks),
    whatsappEnabled: siteConfig.contact.whatsappEnabled,
    siteName: settings?.siteName?.trim() || siteConfig.name,
    tagline: settings?.tagline?.trim() || siteConfig.tagline,
    descriptor: siteConfig.descriptor,
  };
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await client.fetch<SiteSettings | null>(siteSettingsQuery);
  } catch {
    return null;
  }
}

export async function getPublicContactDetails(): Promise<PublicContactDetails> {
  const settings = await getSiteSettings();
  return resolvePublicContact(settings);
}
