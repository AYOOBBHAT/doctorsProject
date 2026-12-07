import {
  formatClinicSchedule,
  type ClinicPlace,
} from "@/config/site";
import { contactSectionContent } from "@/config/contact";

export type ClinicPlaceViewProps = {
  place: Pick<
    ClinicPlace,
    "address" | "mapsUrl" | "days" | "opens" | "closes"
  > & {
    locationName?: string;
    label?: string;
    sundayClosed?: boolean;
    scheduleBadge?: string;
    mapsEmbedUrl?: string;
  };
  /** Visual tone for text/links on dark or light panels. */
  tone?: "dark" | "light" | "footer";
  /** Show section label above the address. */
  showLabel?: boolean;
  /** Compact footer/legal density. */
  compact?: boolean;
  className?: string;
};

const toneClasses = {
  dark: {
    // Place names stay sentence/title case — do not force ALL CAPS.
    label: "text-caption normal-case tracking-wide text-bright-teal",
    badge:
      "inline-flex w-fit rounded-[var(--radius-sm)] border border-bright-teal/35 px-2 py-0.5 text-[0.7rem] tracking-[0.08em] text-bright-teal uppercase",
    name: "font-heading text-small text-ivory",
    address: "text-pretty break-words text-small leading-snug text-ivory/75",
    hours: "text-small text-ivory/75",
    link: "inline-flex text-small text-bright-teal underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal",
  },
  light: {
    label: "text-caption normal-case tracking-wide text-teal",
    badge:
      "inline-flex w-fit rounded-[var(--radius-sm)] border border-teal/25 bg-teal/5 px-2 py-0.5 text-[0.7rem] tracking-[0.08em] text-teal uppercase",
    name: "font-heading text-body text-foreground",
    address:
      "text-pretty break-words text-body leading-relaxed text-foreground/90",
    hours: "text-body text-foreground/80",
    link: "inline-flex text-small text-teal underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
  },
  footer: {
    label: "text-caption normal-case tracking-wide text-ivory/45",
    badge:
      "inline-flex w-fit rounded-[var(--radius-sm)] border border-white/15 px-2 py-0.5 text-[0.65rem] tracking-[0.08em] text-bright-teal/90 uppercase",
    name: "font-heading text-small text-ivory/90",
    address:
      "text-pretty break-words text-small leading-snug text-ivory/65",
    hours: "text-small text-ivory/65",
    link: "inline-flex text-small text-bright-teal/90 underline-offset-4 transition-colors hover:text-bright-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]",
  },
} as const;

/**
 * Verified consultation place — label, optional venue name, address, schedule, Maps link.
 * Does not claim ownership of independent hospitals or polyclinics.
 */
export function ClinicLocation({
  place,
  tone = "dark",
  showLabel = true,
  compact = false,
  className,
}: ClinicPlaceViewProps) {
  if (!place?.address) return null;

  const styles = toneClasses[tone];
  const label = place.label || contactSectionContent.addressLabel;
  const { mapsLinkLabel } = contactSectionContent;
  const schedule = formatClinicSchedule(place);
  const stack = compact ? "stack-xs" : "stack-sm";

  return (
    <div className={className ? `${stack} ${className}` : stack}>
      {showLabel ? <p className={styles.label}>{label}</p> : null}
      {place.scheduleBadge ? (
        <p className={styles.badge}>{place.scheduleBadge}</p>
      ) : null}
      {place.locationName ? (
        <p className={styles.name}>{place.locationName}</p>
      ) : null}
      <p className={styles.address}>{place.address}</p>
      <p className={styles.hours}>Timing: {schedule}</p>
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
