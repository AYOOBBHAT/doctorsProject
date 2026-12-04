import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import type { HomepageSpecialityCard } from "@/sanity/lib/specialities";

export type SpecialityListingCardProps = {
  speciality: HomepageSpecialityCard;
  index: number;
};

/**
 * Speciality card for /specialities — diagram sits in a padded frame so the full image stays visible.
 */
export function SpecialityListingCard({
  speciality,
  index,
}: SpecialityListingCardProps) {
  const { displayImage } = speciality;
  const number = String(index + 1).padStart(2, "0");

  return (
    <StaggerItem className="h-full min-w-0">
      <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]">
        <Link
          href={speciality.href}
          className="relative block aspect-[4/3] bg-[#f7f8f7] outline-none"
          aria-label={`Explore ${speciality.title}`}
        >
          <span className="absolute inset-0 block p-6">
            <span className="relative block h-full w-full overflow-hidden rounded-xl">
              <Image
                src={displayImage.src}
                alt={displayImage.alt}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </span>
          </span>
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <p className="font-display text-2xl leading-none text-teal/80">
            {number}
          </p>
          <h2 className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
            <Link
              href={speciality.href}
              className="outline-none focus-visible:text-teal"
            >
              {speciality.title}
            </Link>
          </h2>
          <p className="flex-1 text-body text-foreground/80">
            {speciality.summary}
          </p>
          <p className="pt-1">
            <Link
              href={speciality.href}
              className="inline-flex items-center gap-2 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
            >
              Explore this speciality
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
