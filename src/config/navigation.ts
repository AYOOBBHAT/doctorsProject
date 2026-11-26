export const navigationLinks = [
  { label: "About", href: "/about" },
  { label: "Specialities", href: "/specialities" },
  { label: "Insights", href: "/insights" },
  { label: "Videos", href: "/videos" },
  { label: "Contact", href: "/#contact" },
] as const;

export const primaryCta = {
  label: "Book a Consultation",
  href: "/#contact",
} as const;

export type NavigationLink = (typeof navigationLinks)[number];
