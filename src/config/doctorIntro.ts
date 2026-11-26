/**
 * Draft homepage copy and verified labels for the Doctor Introduction section.
 * Prefer Sanity `shortBio` / speciality documents when present.
 * This draft text is website copy — not a verified clinical claim.
 */
export const doctorIntroContent = {
  eyebrow: "Advanced Surgical and GI Care",
  heading: "Meet Your Surgeon",
  /**
   * Used only when Sanity `shortBio` is empty.
   * Editable in Studio via Doctor → Short biography.
   */
  draftShortBio:
    "Dr. Imran Abdullah Khan provides a focused approach to surgical and gastrointestinal care, with an emphasis on thoughtful evaluation, clear communication and personalised treatment planning.",
  /** Verified speciality labels supplied for the site — not invented claims. */
  verifiedSpecialityLabels: [
    "Laparoscopic Surgeon",
    "Bariatric",
    "GI and AWR Surgeon",
  ],
  profileCta: {
    label: "Read Full Profile",
    href: "/about",
  },
  fallbackPortrait: {
    src: "/images/hero/dr-imran-abdullah-khan.jpg",
    alt: "Portrait of Dr. Imran Abdullah Khan",
    width: 990,
    height: 1006,
  },
} as const;
