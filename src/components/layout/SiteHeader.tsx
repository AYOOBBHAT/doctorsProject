"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

import { SiteLogo } from "@/components/layout/SiteLogo";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navigationLinks, primaryCta } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || menuOpen
          ? "border-b border-border bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-ivory/90 backdrop-blur-sm",
      )}
    >
      <a
        href="#main-content"
        className="absolute top-3 left-3 z-[60] -translate-y-[160%] rounded-md bg-midnight-navy px-3 py-2 font-heading text-sm text-ivory opacity-0 transition-none focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-teal"
      >
        Skip to main content
      </a>
      <Container
        width="wide"
        className="flex h-[var(--header-height)] items-center justify-between gap-4"
      >
        <SiteLogo size="sm" onClick={closeMenu} />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 xl:flex"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-heading text-[0.8125rem] font-medium tracking-[0.06em] text-foreground/80 uppercase transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <ButtonLink href={primaryCta.href} variant="primary" size="sm">
            {primaryCta.label}
            <span aria-hidden>→</span>
          </ButtonLink>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-foreground hover:bg-background-muted lg:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden className="flex w-5 flex-col gap-1.5">
            <span
              className={cn(
                "block h-0.5 w-full bg-current transition-transform",
                menuOpen && "translate-y-2 rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-current transition-opacity",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-full bg-current transition-transform",
                menuOpen && "-translate-y-2 -rotate-45",
              )}
            />
          </span>
        </Button>
      </Container>

      <div
        id={menuId}
        hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
        className={cn(
          "border-t border-border bg-white lg:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <Container width="wide" className="flex flex-col gap-1 py-5">
          <nav aria-label="Mobile primary" className="flex flex-col">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-3.5 font-heading text-base tracking-wide text-foreground transition-colors hover:bg-background-muted hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 px-2 pb-2">
            <ButtonLink
              href={primaryCta.href}
              variant="primary"
              size="md"
              className="w-full"
              onClick={closeMenu}
            >
              {primaryCta.label}
              <span aria-hidden>→</span>
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
