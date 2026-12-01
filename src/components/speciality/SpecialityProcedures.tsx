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
import { specialityDetailContent } from "@/config/specialityDetail";
import type { SpecialityProcedureItem } from "@/lib/specialityProcedures";

export type SpecialityProceduresProps = {
  procedures: SpecialityProcedureItem[];
};

export function SpecialityProcedures({
  procedures,
}: SpecialityProceduresProps) {
  if (!procedures.length) return null;

  const { procedures: copy } = specialityDetailContent;

  return (
    <Section
      id="procedures"
      tone="ivory"
      spacing="lg"
      aria-labelledby="speciality-procedures-heading"
    >
      <Container width="wide" className="stack-lg">
        <div className="mx-auto max-w-2xl text-center stack-md">
          <FadeIn direction="up">
            <p className="text-caption text-teal">{copy.eyebrow}</p>
          </FadeIn>
          <Heading
            id="speciality-procedures-heading"
            level={2}
            variant="display"
            className="text-foreground"
          >
            <RevealText as="span" text={copy.heading} />
          </Heading>
        </div>

        <StaggerChildren
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
          stagger={0.05}
          role="list"
          aria-label="Relevant procedures and treatment areas"
        >
          {procedures.map((procedure, index) => {
            const number = String(index + 1).padStart(2, "0");
            const body = (
              <div className="flex items-baseline gap-4">
                <p className="font-display text-2xl leading-none text-teal/75">
                  {number}
                </p>
                <div className="min-w-0 flex-1 stack-sm">
                  <p className="font-heading text-lg text-foreground">
                    {procedure.title}
                  </p>
                  {procedure.description ? (
                    <p className="text-body text-foreground/75">
                      {procedure.description}
                    </p>
                  ) : null}
                  {procedure.subprocedures.length > 0 ? (
                    <ul
                      className="stack-xs border-l border-border pl-4"
                      aria-label={`Procedures under ${procedure.title}`}
                    >
                      {procedure.subprocedures.map((child) => (
                        <li
                          key={`${procedure.title}-${child}`}
                          className="text-body text-foreground/80"
                        >
                          {child}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {procedure.href ? (
                    <p className="pt-1 text-small text-teal">
                      View treatment guide
                      <span aria-hidden> →</span>
                    </p>
                  ) : null}
                </div>
              </div>
            );

            return (
              <StaggerItem
                key={`${procedure.title}-${index}`}
                role="listitem"
                className="rounded-[var(--radius-lg)] border border-border bg-white p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-soft)]"
              >
                {procedure.href ? (
                  <Link
                    href={procedure.href}
                    className="block outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    aria-label={`${procedure.title} — view treatment guide`}
                  >
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
