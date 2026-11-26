import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { homeHeroContent } from "@/config/homeHero";
import { cn } from "@/lib/cn";

export type HomeHeroMediaProps = {
  className?: string;
};

/**
 * Option 5 portrait frame for the homepage hero.
 */
export function HomeHeroMedia({ className }: HomeHeroMediaProps) {
  const { portrait } = homeHeroContent;

  return (
    <PortraitFrame
      className={cn(className)}
      src={portrait.src}
      alt={portrait.alt}
      width={portrait.width}
      height={portrait.height}
      priority
      sizes="(max-width: 1024px) 100vw, 42vw"
    />
  );
}
