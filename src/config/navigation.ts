import { getColorectalNavChildren } from "@/config/colorectalSurgery";
import { getHerniaNavChildren } from "@/config/herniaSurgery";
import { getLaparoscopicNavChildren } from "@/config/laparoscopicSurgery";

export type NavigationChildLink = {
  label: string;
  href: string;
};

export type NavigationLink = {
  label: string;
  href: string;
  children?: NavigationChildLink[];
};

export const navigationLinks: NavigationLink[] = [
  { label: "About", href: "/about" },
  { label: "Specialities", href: "/specialities" },
  {
    label: "Colorectal Surgery",
    href: "/colorectal-surgery",
    children: getColorectalNavChildren(),
  },
  {
    label: "Laparoscopic Surgery",
    href: "/laparoscopic-surgery",
    children: getLaparoscopicNavChildren(),
  },
  {
    label: "Hernia Surgery",
    href: "/hernia-surgery",
    children: getHerniaNavChildren(),
  },
  { label: "Insights", href: "/insights" },
  { label: "Videos", href: "/videos" },
  { label: "Contact", href: "/#contact" },
];

export const primaryCta = {
  label: "Book a Consultation",
  href: "/#contact",
} as const;
