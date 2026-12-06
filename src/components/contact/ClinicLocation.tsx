import type { ClinicPlace } from "@/config/site";
import { contactSectionContent } from "@/config/contact";

export type ClinicPlaceViewProps = {
  place: Pick<ClinicPlace, "address" | "mapsUrl"> & {
    locationName?: string;
    label?: string;
    hours?: string;
  };
  /** Visual tone for text/links on dark or light panels. */
  tone?: "dark" | "light" | "footer";
  /** Show section label above the address. */
  showLabel?: boolean;
  className?: string;
};

const toneClasses = {
  dark: {
    // Place names stay sentence/title case — do not force ALL CAPS.
    label: "text-caption normal-case tracking-wide text-bright-teal",
    name: "font-heading text-small text-ivory",
    address: "text-pretty break-words text-small leading-snug text-ivory/75",
    hours: "text-small text-ivory/75",
    link: "inline-flex text-small text-bright-teal underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal",
  },
  light: {
    label: "text-caption normal-case tracking-wide text-teal",
    name: "font-heading text-body text-foreground",
    address:
      "text-pretty break-words text-body leading-relaxed text-foreground/90",
    hours: "text-body text-foreground/80",
    link: "inline-flex text-small text-teal underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
  },
  footer: {
    label: "text-caption normal-case tracking-wide text-ivory/45",
    name: "font-heading text-small text-ivory/90",
    address:
      "text-pretty break-words text-small leading-snug text-ivory/65",
    hours: "text-small text-ivory/65",
    link: "inline-flex text-small text-bright-teal/90 underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]",
  },
} as const;

/**
 * Verified clinic place — label, optional name, street address, Maps link.
 */
export function ClinicLocation({
  place,
  tone = "dark",
  showLabel = true,
  className,
}: ClinicPlaceViewProps) {
  if (!place?.address) return null;

  const styles = toneClasses[tone];
  const label = place.label || contactSectionContent.addressLabel;
  const { mapsLinkLabel } = contactSectionContent;

  return (
    <div className={className ? `stack-sm ${className}` : "stack-sm"}>
      {showLabel ? <p className={styles.label}>{label}</p> : null}
      {place.locationName ? (
        <p className={styles.name}>{place.locationName}</p>
      ) : null}
      <p className={styles.address}>{place.address}</p>
      {place.hours ? (
        <p className={styles.hours}>Timing: {place.hours}</p>
      ) : null}
      {place.mapsUrl ? (
        <a
          href={place.mapsUrl}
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
  mapsEmbedUrl: string;
  locationName?: string;
  className?: string;
  title?: string;
};

/** Embedded Google Map for a verified place. */
export function ClinicMapEmbed({
  mapsEmbedUrl,
  locationName,
  className,
  title,
}: ClinicMapEmbedProps) {
  if (!mapsEmbedUrl) return null;

  const mapTitle =
    title || `Map showing ${locationName || "clinic"} location`;

  return (
    <iframe
      title={mapTitle}
      src={mapsEmbedUrl}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
