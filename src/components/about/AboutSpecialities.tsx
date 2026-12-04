import Link from "next/link";

import { FadeIn } from "@/components/animations/FadeIn";
import { RevealText } from "@/components/animations/RevealText";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { aboutPageContent } from "@/config/about";
import { approvedSpecialities } from "@/config/specialities";
import type { Doctor } from "@/types/sanity";

export type AboutSpecialitiesProps = {
  doctor: Doctor | null;
};

type SpecialityLink = {
  title: string;
  href: string;
};

function resolveLinks(doctor: Doctor | null): SpecialityLink[] {
  const fromSanity: SpecialityLink[] = [];

  for (const item of doctor?.specialities ?? []) {
    const title = item.title?.trim();
    const slug = item.slug?.current?.trim();
    if (!title) continue;

    const approved = approvedSpecialities.find(
      (entry) =>
        entry.slug === slug ||
        entry.title.toLowerCase() === title.toLowerCase() ||
        entry.match.some((token) =>
          title.toLowerCase().includes(token.toLowerCase()),
        ),
    );

    // Only link approved speciality detail routes — never invent URLs.
    if (!approved) continue;

    fromSanity.push({
      title: approved.title,
      href: approved.href,
    });
  }

  if (fromSanity.length > 0) {
    // Ensure every approved focus area is listed, even if CMS omitted it.
    const missing = approvedSpecialities
      .filter(
        (item) =>
          !fromSanity.some(
            (entry) => entry.href === item.href || entry.title === item.title,
          ),
      )
      .map((item) => ({ title: item.title, href: item.href }));

    return [...fromSanity, ...missing];
  }

  return approvedSpecialities.map((item) => ({
    title: item.title,
    href: item.href,
  }));
}

export function AboutSpecialities({ doctor }: AboutSpecialitiesProps) {
  const links = resolveLinks(doctor);
  const { specialities } = aboutPageContent;

  return (
    <Section
      id="specialities"
      tone="ivory"
      spacing="lg"
      aria-labelledby="about-specialities-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{specialities.eyebrow}</p>
          </FadeIn>
          <Heading
            id="about-specialities-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={specialities.heading} />
          </Heading>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-lead text-foreground-muted">
              {specialities.supportingText}
            </p>
          </FadeIn>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          stagger={0.06}
          role="list"
          aria-label="Surgical specialities"
        >
          {links.map((item, index) => (
            <StaggerItem
              key={item.href}
              role="listitem"
              className="rounded-[var(--radius-lg)] border border-border bg-white p-6 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)]"
            >
              <div className="stack-sm">
                <p className="font-display text-3xl leading-none text-teal/75">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-title text-foreground">
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-teal focus-visible:text-teal"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p>
                  <Link
                    href={item.href}
                    className="text-small text-teal transition-colors hover:text-bright-teal focus-visible:text-bright-teal"
                  >
                    {specialities.viewLabel} →
                  </Link>
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
