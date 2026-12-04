import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import { ServiceBreadcrumb } from "@/components/service/ServiceBreadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Section } from "@/components/ui/Section";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type ServiceHeroModel = {
  title: string;
  eyebrow: string;
  summary: string;
  heroImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  contactCta: {
    phoneLabel: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export type ServiceHeroProps = {
  service: ServiceHeroModel;
  contact: PublicContactDetails;
  /** Optional parent crumb for section hubs other than Colorectal Surgery. */
  breadcrumbParent?: {
    href: string;
    label: string;
  };
};

export function ServiceHero({
  service,
  contact,
  breadcrumbParent,
}: ServiceHeroProps) {
  const phoneHref = `tel:${contact.phoneTel}`;

  return (
    <Section
      id="service-hero"
      tone="ivory"
      spacing="none"
      aria-labelledby="service-heading"
      className="relative isolate overflow-hidden"
    >
      <Container
        width="wide"
        className="relative grid grid-cols-1 items-center gap-12 pt-[calc(var(--header-height)+2.5rem)] pb-16 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-[calc(var(--header-height)+3.5rem)] lg:pb-24"
      >
        <div className="stack-md lg:col-span-6 lg:pb-2">
          <FadeIn direction="up">
            <ServiceBreadcrumb
              title={service.title}
              parentHref={breadcrumbParent?.href}
              parentLabel={breadcrumbParent?.label}
            />
          </FadeIn>

          <FadeIn direction="up" delay={0.04}>
            <p className="text-caption text-teal">{service.eyebrow}</p>
          </FadeIn>

          <Heading
            id="service-heading"
            level={1}
            variant="display"
            className="max-w-[16ch] text-foreground"
          >
            <RevealText as="span" text={service.title} />
          </Heading>

          <FadeIn direction="up" delay={0.1}>
            <p className="max-w-md text-lead text-foreground-muted">
              {service.summary}
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.16}>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink href={phoneHref} variant="primary" size="md">
                {service.contactCta.phoneLabel}
                <span aria-hidden>→</span>
              </ButtonLink>
              <ButtonLink
                href={service.contactCta.ctaHref}
                variant="outline"
                size="md"
              >
                {service.contactCta.ctaLabel}
              </ButtonLink>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="up" delay={0.08} className="relative lg:col-span-6">
          <PortraitFrame
            src={service.heroImage.src}
            alt={service.heroImage.alt}
            width={service.heroImage.width}
            height={service.heroImage.height}
            priority
            fit="contain"
          />
        </FadeIn>
      </Container>
    </Section>
  );
}
