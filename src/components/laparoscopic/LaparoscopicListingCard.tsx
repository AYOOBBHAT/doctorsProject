import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import {
  laparoscopicPageContent,
  type LaparoscopicDirectoryEntry,
} from "@/config/laparoscopicSurgery";

export type LaparoscopicListingCardProps = {
  entry: LaparoscopicDirectoryEntry;
  index: number;
};

/**
 * Treatment card for the Laparoscopic Surgery directory.
 */
export function LaparoscopicListingCard({
  entry,
  index,
}: LaparoscopicListingCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const cta = entry.pageAvailable
    ? laparoscopicPageContent.cardCta
    : laparoscopicPageContent.cardCtaPending;

  return (
    <StaggerItem className="h-full min-w-0">
      <article
        id={entry.slug}
        className="group flex h-full scroll-mt-[calc(var(--header-height)+1rem)] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]"
      >
        <Link
          href={entry.href}
          className="relative block aspect-[5/4] overflow-hidden bg-background-muted outline-none"
          aria-label={`${cta}: ${entry.title}`}
        >
          <Image
            src={entry.image.src}
            alt={entry.image.alt}
            width={entry.image.width}
            height={entry.image.height}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <p className="font-display text-2xl leading-none text-teal/80">
            {number}
          </p>
          <h2 className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
            <Link
              href={entry.href}
              className="outline-none focus-visible:text-teal"
            >
              {entry.title}
            </Link>
          </h2>
          <p className="flex-1 text-body text-foreground/80">
            {entry.shortDescription}
          </p>
          <p className="pt-1">
            <Link
              href={entry.href}
              className="inline-flex items-center gap-2 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
            >
              {cta}
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full border border-teal/30 text-teal transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-white"
              >
                →
              </span>
            </Link>
          </p>
        </div>
      </article>
    </StaggerItem>
  );
}
