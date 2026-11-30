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
          {procedures.map((procedure, index) => (
            <StaggerItem
              key={`${procedure.title}-${index}`}
              role="listitem"
              className="rounded-[var(--radius-lg)] border border-border bg-white p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-baseline gap-4">
                <p className="font-display text-2xl leading-none text-teal/75">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="min-w-0 flex-1 stack-sm">
                  <p className="font-heading text-lg text-foreground">
                    {procedure.title}
                  </p>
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
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Container>
    </Section>
  );
}
