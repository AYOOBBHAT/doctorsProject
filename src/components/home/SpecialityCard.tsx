import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import type { HomepageSpecialityCard } from "@/sanity/lib/specialities";

export type SpecialityCardProps = {
  speciality: HomepageSpecialityCard;
  index: number;
};

/**
 * Option 5 numbered speciality card with image and arrow affordance.
 */
export function SpecialityCard({ speciality, index }: SpecialityCardProps) {
  const { displayImage } = speciality;
  const number = String(index + 1).padStart(2, "0");

  return (
    <StaggerItem className="h-full min-w-0">
      <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]">
        <Link
          href={speciality.href}
          className="relative block aspect-[5/4] overflow-hidden bg-background-muted outline-none"
          aria-label={`View ${speciality.title}`}
        >
          <Image
            src={displayImage.src}
            alt={displayImage.alt}
            width={displayImage.width}
            height={displayImage.height}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <p className="font-display text-2xl leading-none text-teal/80">
            {number}
          </p>
          <h3 className="font-heading text-title text-foreground transition-colors group-hover:text-teal">
            <Link
              href={speciality.href}
              className="outline-none focus-visible:text-teal"
            >
              {speciality.title}
            </Link>
          </h3>
          <p className="flex-1 text-body text-foreground/80 line-clamp-3">
            {speciality.summary}
          </p>
          <p className="pt-1">
            <Link
              href={speciality.href}
              className="inline-flex items-center gap-2 font-heading text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
            >
              View speciality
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
