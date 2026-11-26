import Image from "next/image";
import Link from "next/link";

import { StaggerItem } from "@/components/animations/StaggerChildren";
import { cn } from "@/lib/cn";
import type { HomepageSpecialityCard } from "@/sanity/lib/specialities";

export type SpecialityListingCardProps = {
  speciality: HomepageSpecialityCard;
  index: number;
};

/**
 * Human-facing speciality card for the /specialities listing.
 */
export function SpecialityListingCard({
  speciality,
  index,
}: SpecialityListingCardProps) {
  const { displayImage } = speciality;
  const number = String(index + 1).padStart(2, "0");
  const featured = index === 0;

  return (
    <StaggerItem
      className={cn(
        "h-full min-w-0",
        featured && "md:col-span-2 lg:col-span-2",
      )}
    >
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-border bg-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          featured ? "md:min-h-[22rem] lg:min-h-[26rem]" : "min-h-[22rem]",
        )}
      >
        <Link
          href={speciality.href}
          className={cn(
            "relative block overflow-hidden bg-background-muted outline-none",
            featured ? "aspect-[16/10] md:aspect-auto md:flex-1 md:min-h-[16rem]" : "aspect-[4/3]",
          )}
          aria-label={`Explore ${speciality.title}`}
        >
          <Image
            src={displayImage.src}
            alt={displayImage.alt}
            width={displayImage.width}
            height={displayImage.height}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(15_61_60_/_0.72)_100%)]"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <p className="mb-2 font-display text-3xl leading-none text-bright-teal/90">
              {number}
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-tight text-ivory">
              {speciality.title}
            </h2>
          </div>
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
          <p className="flex-1 text-body text-foreground/80">
            {speciality.summary}
          </p>
          <Link
            href={speciality.href}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-teal/20 bg-teal/5 px-4 py-2 font-heading text-small text-teal transition-colors hover:border-teal hover:bg-teal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            Explore this speciality
            <span aria-hidden>→</span>
          </Link>
        </div>
      </article>
    </StaggerItem>
  );
}
