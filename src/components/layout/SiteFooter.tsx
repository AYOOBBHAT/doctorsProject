import Link from "next/link";

import { ClinicLocation } from "@/components/contact/ClinicLocation";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { legalRoutes } from "@/config/legal";
import { navigationLinks } from "@/config/navigation";
import type { PublicContactDetails } from "@/sanity/lib/siteSettings";

export type SiteFooterProps = {
  contact: PublicContactDetails;
};

export function SiteFooter({ contact }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${contact.phoneTel}`;

  return (
    <>
    <Section
      as="footer"
      tone="footer"
      spacing="none"
      aria-labelledby="site-footer-heading"
      className="relative isolate border-t border-white/8"
    >
      <Container width="wide" className="relative py-14 md:py-16">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="stack-md lg:col-span-5">
            <div className="stack-sm">
              <h2 id="site-footer-heading" className="sr-only">
                {contact.siteName}
              </h2>
              <SiteLogo size="md" inverse />
              <p className="text-caption text-bright-teal">
                {contact.descriptor}
              </p>
            </div>
            <p className="max-w-sm font-heading text-body text-ivory/70">
              {contact.tagline}
            </p>
          </div>

          <div className="stack-md lg:col-span-3 lg:col-start-7">
            <p className="text-caption text-ivory/45">Explore</p>
            <nav aria-label="Footer">
              <ul className="stack-sm">
                {navigationLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-heading text-body text-ivory/80 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="stack-md lg:col-span-3">
            <p className="text-caption text-ivory/45">Contact</p>
            <div className="stack-sm">
              <a
                href={phoneHref}
                className="font-heading text-body text-ivory transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
              >
                {contact.phoneDisplay}
              </a>
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-heading text-body text-ivory/80 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
                >
                  {contact.email}
                </a>
              ) : null}
              <div className="stack-md">
                {contact.locations
                  .filter((place) => place.address)
                  .map((place) => (
                    <ClinicLocation
                      key={place.id}
                      place={place}
                      tone="footer"
                      showLabel
                      compact
                    />
                  ))}
              </div>
            </div>

            {contact.socialLinks.length > 0 ? (
              <ul
                className="flex flex-wrap gap-x-5 gap-y-2 pt-1"
                aria-label="Social links"
              >
                {contact.socialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-small text-ivory/65 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-small text-ivory/45">
            © {year} {contact.siteName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link
                  href={legalRoutes.privacy.href}
                  className="text-small text-ivory/65 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
                >
                  {legalRoutes.privacy.label}
                </Link>
              </li>
              <li>
                <Link
                  href={legalRoutes.terms.href}
                  className="text-small text-ivory/65 transition-colors hover:text-bright-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1520]"
                >
                  {legalRoutes.terms.label}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </Section>
    <WhatsAppFloatingButton contact={contact} />
    </>
  );
}
