import type { PublicContactDetails } from "@/sanity/lib/siteSettings";
import { contactSectionContent } from "@/config/contact";

export type ClinicLocationProps = {
  contact: PublicContactDetails;
  /** Visual tone for text/links on dark or light panels. */
  tone?: "dark" | "light" | "footer";
  /** Show section label above the address. */
  showLabel?: boolean;
  className?: string;
};

const toneClasses = {
  dark: {
    label: "text-caption text-bright-teal",
    name: "font-heading text-body text-ivory",
    address: "text-pretty break-words text-body leading-relaxed text-ivory/75",
    link: "inline-flex text-small text-bright-teal underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal",
  },
  light: {
    label: "text-caption text-teal",
    name: "font-heading text-body text-foreground",
    address:
      "text-pretty break-words text-body leading-relaxed text-foreground/90",
    link: "inline-flex text-small text-teal underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
  },
  footer: {
    label: "sr-only",
    name: "font-heading text-body text-ivory/90",
    address:
      "text-pretty break-words text-small leading-relaxed text-ivory/65",
    link: "inline-flex text-small text-bright-teal/90 underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]",
  },
} as const;

/**
 * Verified clinic location from Google Business Profile — name, address, Maps link.
 */
export function ClinicLocation({
  contact,
  tone = "dark",
  showLabel = true,
  className,
}: ClinicLocationProps) {
  if (!contact.address) return null;

  const styles = toneClasses[tone];
  const { addressLabel, mapsLinkLabel } = contactSectionContent;

  return (
    <div className={className ? `stack-sm ${className}` : "stack-sm"}>
      {showLabel ? <p className={styles.label}>{addressLabel}</p> : null}
      {contact.locationName ? (
        <p className={styles.name}>{contact.locationName}</p>
      ) : null}
      <p className={styles.address}>{contact.address}</p>
      {contact.mapsUrl ? (
        <a
          href={contact.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          {mapsLinkLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}

export type ClinicMapEmbedProps = {
  contact: PublicContactDetails;
  className?: string;
  title?: string;
};

/** Embedded Google Map for the verified business place. */
export function ClinicMapEmbed({
  contact,
  className,
  title,
}: ClinicMapEmbedProps) {
  if (!contact.mapsEmbedUrl) return null;

  const mapTitle =
    title ||
    `Map showing ${contact.locationName || "clinic"} location`;

  return (
    <iframe
      title={mapTitle}
      src={contact.mapsEmbedUrl}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
