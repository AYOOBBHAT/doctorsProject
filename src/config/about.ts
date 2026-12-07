/**
 * Doctor profile page (`/about`) copy and section structure.
 * Biography and credentials come from Sanity — never invent them here.
 */
export const aboutPageContent = {
  descriptorFallback: "Advanced Surgical and GI Care",
  hero: {
    /** Shown under the doctor name on the About profile hero. */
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
    heading: "About the Surgeon",
    emptyBio:
      "A full professional biography will appear here once it is published in Sanity Studio.",
  },
  specialities: {
    eyebrow: "Areas of Focus",
    heading: "Surgical Specialities",
    supportingText:
      "Dr. Imran Abdullah Khan's practice focuses on the following areas of surgical care.",
    viewLabel: "View speciality",
  },
  credentials: {
    eyebrow: "Credentials",
    heading: "Experience and Qualifications",
    supportingText:
      "Verified professional details published for The Surgeon House.",
    empty:
      "Verified qualifications and professional details will appear here once they are added in Sanity Studio.",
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
    heading: "Start a Conversation About Your Care",
    supportingText:
      "For appointment enquiries and general information, contact the clinic using the verified number below.",
    phoneLabel: "Call the clinic",
    ctaLabel: "Contact the Clinic",
    href: "/contact",
  },
} as const;
