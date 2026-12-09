/**
 * Doctor profile page (`/about`) copy and section structure.
 * Biography and credentials come from Sanity — never invent them here.
 *
 * `hero.titleLine` is the site-approved professional title fallback when Sanity
 * `professionalTitle` is empty. Keep these aligned in Studio when publishing.
 */
export const aboutPageContent = {
  descriptorFallback: "Advanced Surgical and GI Care",
  /**
   * Fallback meta description when Sanity doctor SEO is empty.
   * Verified practice framing only — no ranking claims.
   */
  metaDescriptionFallback:
    "Dr. Imran Abdullah Khan is an advanced laparoscopic, bariatric, GI and abdominal wall reconstruction surgeon practising in Srinagar, Jammu and Kashmir. View verified qualifications, training and consultation locations at The Surgeon House.",
  hero: {
    /**
     * Approved public title under the doctor name.
     * Overridden by Sanity `professionalTitle` when that field is published.
     */
    titleLine: "Advanced Laparoscopic, Bariatric, GI And AWR Surgeon",
    supportingTextFallback:
      "General and minimal access surgeon focused on clear communication, careful evaluation, and personalised surgical care planning.",
    primaryCta: {
      label: "Book a Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "View Specialities",
      href: "/specialities",
    },
  },
  introduction: {
    eyebrow: "Professional Introduction",
    heading: "Who is Dr. Imran Abdullah Khan?",
    emptyBio:
      "A full professional biography will appear here once it is published in Sanity Studio.",
  },
  specialities: {
    eyebrow: "Areas of Focus",
    heading: "Areas of Surgical Practice",
    supportingText:
      "Dr. Imran Abdullah Khan provides consultation and surgical care across the following areas of practice.",
    viewLabel: "View speciality",
  },
  credentials: {
    eyebrow: "Credentials",
    heading: "Qualifications, Training and Professional Background",
    supportingText:
      "Verified qualifications, surgical training, current and previous professional roles, and memberships published for The Surgeon House.",
    empty:
      "Verified qualifications and professional details will appear here once they are added in Sanity Studio.",
    qualificationsHeading: "Qualifications",
    trainingHeading: "Surgical Training",
    currentRoleHeading: "Current Professional Role",
    previousExperienceHeading: "Previous Professional Experience",
    membershipsHeading: "Professional Memberships",
    affiliationsHeading: "Hospital Affiliations",
    currentAffiliationsHeading: "Current",
    formerAffiliationsHeading: "Previous",
    groups: [
      { key: "qualifications", label: "Qualifications" },
      { key: "experience", label: "Professional Experience" },
      { key: "training", label: "Training" },
      { key: "memberships", label: "Professional Memberships" },
      { key: "affiliations", label: "Hospital Affiliations" },
    ] as const,
    presentations: {
      eyebrow: "Faculty stage",
      heading: "Conference Presentations & Faculty Roles",
      supportingText:
        "Selected invited faculty talks, accepted surgical videos, and award-winning presentations.",
      items: [
        {
          year: 2026,
          role: "Video Presentation",
          topic:
            "Concomitant e-TEP for Ventral and Bilateral Inguinal Hernia",
          venue: "JAKASICON 2026",
          location: "AIIMS Jammu",
        },
        {
          year: 2025,
          role: "Best Video Presentation",
          topic:
            "Laparoscopic CBD Exploration post cholecystectomy failed ERCP",
          venue: "LAPAROSURG 2025",
        },
        {
          year: 2025,
          role: "Faculty Presentation",
          topic: "Laparoscopic Anterior Resection",
          venue: "JAKASICON 2025",
        },
        {
          year: 2025,
          role: "Surgical Video Accepted",
          venue: "SAGES 2025",
        },
        {
          year: 2024,
          role: "Faculty Presentation",
          topic: "VATS Pleural Cystectomy",
          venue: "AMASICON 2024",
        },
        {
          year: 2024,
          role: "Faculty Presentation",
          topic: "Endoscopic TAR Top Down Approach",
          venue: "Hernia Summit 2024",
        },
        {
          year: 2024,
          role: "Faculty Presentation",
          topic: "Laparoscopic Cystogastrostomy",
          venue: "JAKASICON 2024",
        },
        {
          year: 2024,
          role: "Faculty Presentation",
          topic: "Laparoscopic Left Flank Hernia Repair",
          venue: "Young HSICON 2024",
        },
        {
          year: 2024,
          role: "Faculty Presentation",
          topic: "TAPP Inguinal Hernia Repair",
          venue: "Hernia Carnival 2024",
        },
        {
          year: 2024,
          role: "Surgical Video Accepted",
          venue: "SAGES 2024",
        },
        {
          year: 2019,
          role: "Best Video Presentation",
          topic: "Laparoscopic Ladd’s Procedure",
          venue: "AMASICON 2019",
        },
      ],
    },
  },
  approach: {
    eyebrow: "Professional Approach",
    heading: "A Thoughtful Approach to Care",
    supportingText:
      "Clear communication and careful evaluation guide every stage of the patient journey.",
  },
  contactCta: {
    eyebrow: "Get in Touch",
    heading: "Where to Consult Dr. Imran Abdullah Khan",
    supportingText:
      "Consultations are available at the verified locations listed below. For appointment enquiries and general information, contact the clinic using the verified number.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    href: "/contact",
  },
} as const;
