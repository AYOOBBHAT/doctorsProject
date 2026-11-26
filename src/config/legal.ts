import { siteConfig } from "@/config/site";

/**
 * Draft website legal pages for The Surgeon House.
 * Content reflects verified project behaviour only — not a certified legal opinion.
 */
export const legalPageMeta = {
  lastUpdatedISO: "2026-11-25",
  lastUpdatedLabel: "25 November 2026",
  disclaimer:
    "These pages are draft website policies prepared for The Surgeon House website. They are not a substitute for advice from a qualified Indian legal professional and are not presented as certified or guaranteed compliance.",
} as const;

export const legalRoutes = {
  privacy: {
    href: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    description: `Privacy practices for the ${siteConfig.name} website.`,
  },
  terms: {
    href: "/terms-and-conditions",
    label: "Terms & Conditions",
    title: "Terms & Conditions",
    description: `Terms of use for the ${siteConfig.name} website.`,
  },
} as const;

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export const privacyPolicySections: LegalSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    paragraphs: [
      `This Privacy Policy explains how ${siteConfig.name} (“this website”), representing ${siteConfig.doctorName}, handles information in connection with visits to the site.`,
      "This policy describes only practices that reflect the current website implementation. It does not claim that the website collects patient medical records, that it is HIPAA compliant, or that data is encrypted or deleted on any particular schedule, unless those practices are separately verified.",
    ],
  },
  {
    id: "scope",
    heading: "What this website is for",
    paragraphs: [
      "This website provides publicly available information about the practice, surgical specialities, educational articles, educational videos and contact details.",
      "It is not a patient portal and is not designed to collect clinical medical records through visitor forms.",
    ],
  },
  {
    id: "information-you-provide",
    heading: "Information you may provide",
    paragraphs: [
      "At present, this website does not include an operational online enquiry or contact form. Visitors are invited to contact the clinic by telephone and, where published on the website, by email or using the displayed address.",
      "If you choose to contact the clinic by phone, email or another channel outside this website, the information you share in that communication is handled outside the website form workflow described here.",
    ],
  },
  {
    id: "technical-data",
    heading: "Technical and hosting data",
    paragraphs: [
      "Like most websites, this site is delivered through hosting and network infrastructure that may process technical information such as IP address, browser type, requested pages, timestamps and similar server or delivery logs as part of ordinary operation, security and troubleshooting.",
      "The exact log retention practices of any hosting or content-delivery provider are governed by that provider’s own terms and have not been independently documented in this project’s application code.",
    ],
  },
  {
    id: "cookies-analytics",
    heading: "Cookies, analytics and tracking",
    paragraphs: [
      "The current public website codebase does not include third-party analytics, advertising pixels or a marketing cookie banner.",
      "Essential browser and hosting behaviour required to load pages may still occur. No claim is made that all cookies or tracking are impossible in every browsing environment.",
      "If non-essential cookies or tracking tools are added later, this policy should be updated and any required consent mechanism considered at that time.",
    ],
  },
  {
    id: "service-providers",
    heading: "Service providers used by the website",
    paragraphs: [
      "The website uses third-party services to publish and deliver content:",
    ],
    bullets: [
      "Sanity — content management for published website content such as doctor profile details, specialities, articles, videos and site settings. Public visitors receive published content through the website; Studio access is for authorised content editors.",
      "Cloudinary — storage and delivery of images and videos referenced by the website. Cloudinary upload signing is used for authorised Studio media workflows, not as a visitor-facing data-collection form.",
      "Hosting and related infrastructure used to serve the website may process technical request data as described above.",
    ],
  },
  {
    id: "sharing",
    heading: "Sharing of information",
    paragraphs: [
      "The website does not operate a visitor form that submits personal enquiry data into this application for onward sale or advertising exchange.",
      "Information may be processed by the service providers listed above solely to operate, host, publish and deliver the website and its media.",
      "Public contact details shown on the website (such as a phone number and, where published, email or address) are intended for clinic communication and may also appear in site configuration or content managed in Sanity.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    paragraphs: [
      "This website is intended for a general adult audience seeking information about surgical and gastrointestinal care. It is not directed at children and is not designed to knowingly collect personal information from children through website forms.",
    ],
  },
  {
    id: "your-choices",
    heading: "Your choices and privacy requests",
    paragraphs: [
      "Because there is currently no website enquiry form storing submissions in this application, privacy requests relating to information you may have shared directly with the clinic should be raised with the clinic using the published contact details.",
      "You may also ask for clarification about this website’s privacy practices using the contact details listed on this page.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    paragraphs: [
      "This policy may be updated when website functionality or data practices change. The “Last updated” date on this page will be revised when a genuine update is published.",
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    paragraphs: [
      `For privacy questions about this website, contact the clinic using the phone number published on ${siteConfig.name}.`,
      "Where an email address or clinic address is published in Site Settings and shown on the website, you may also use those details.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "agreement",
    heading: "Agreement to these terms",
    paragraphs: [
      `By accessing or using ${siteConfig.name} (“this website”), you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
      "These terms apply to the informational website only. They are draft website terms and are not a substitute for advice from a qualified Indian legal professional.",
    ],
  },
  {
    id: "informational-content",
    heading: "Informational nature of the content",
    paragraphs: [
      "Content on this website — including speciality descriptions, articles, videos and profile information — is provided for general educational and informational purposes.",
      "Website content is not personalised medical advice and is not a substitute for professional medical consultation, diagnosis or treatment.",
      "Always seek the advice of a qualified healthcare professional with any questions you may have regarding a medical condition or treatment decision.",
    ],
  },
  {
    id: "no-outcomes",
    heading: "No guarantee of outcomes",
    paragraphs: [
      "Nothing on this website guarantees any particular medical or surgical outcome.",
      "Individual clinical decisions depend on professional assessment, clinical circumstances and other factors that cannot be determined from website content alone.",
    ],
  },
  {
    id: "no-emergency",
    heading: "Emergencies and appointments",
    paragraphs: [
      "This website is not an emergency service. If you believe you are experiencing a medical emergency, seek emergency care through appropriate local emergency services.",
      "Appointment and clinic enquiries should be made using the contact details published on the website. An online enquiry form is not currently available.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "Website content and intellectual property",
    paragraphs: [
      `Text, design, branding, imagery, video and other materials on this website are protected by applicable intellectual property laws and remain the property of ${siteConfig.name}, ${siteConfig.doctorName}, or their respective rights holders, as applicable.`,
      "You may view and temporarily download materials for your personal, non-commercial use of the website. You may not copy, reproduce, distribute, modify, publicly display or create derivative works from website materials for commercial purposes without prior written permission from the rights holder, except where applicable law allows.",
    ],
  },
  {
    id: "permitted-use",
    heading: "Permitted use",
    paragraphs: [
      "You agree to use this website only for lawful purposes and in a manner that does not impair the site’s availability or security for others.",
      "You must not attempt to gain unauthorised access to the website, its related systems, content-management tools or media infrastructure, and you must not misuse contact details published on the website for spam or unlawful solicitation.",
    ],
  },
  {
    id: "third-parties",
    heading: "External links and third-party services",
    paragraphs: [
      "The website may display links to third-party websites or services, including social profiles published through site settings, and may load media or content through third-party providers such as Sanity and Cloudinary.",
      `Third-party sites and services are governed by their own terms and privacy practices. ${siteConfig.name} is not responsible for the content, availability or practices of third-party websites you choose to visit.`,
    ],
  },
  {
    id: "accuracy",
    heading: "Accuracy and availability",
    paragraphs: [
      "Reasonable efforts are made to keep website information current, but content may change, contain errors or become outdated without notice.",
      "The website may be unavailable from time to time due to maintenance, hosting issues or circumstances beyond the operator’s reasonable control.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    paragraphs: [
      `To the fullest extent permitted by applicable law, ${siteConfig.name} and ${siteConfig.doctorName} disclaim liability for any loss or damage arising from your use of, or reliance on, website content, including decisions made without appropriate professional medical consultation.`,
      "Nothing in these terms seeks to exclude or limit liability that cannot be excluded or limited under applicable law.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    paragraphs: [
      "These terms may be updated from time to time. The “Last updated” date on this page will be revised when a genuine update is published. Continued use of the website after changes are posted constitutes acceptance of the updated terms to the extent permitted by law.",
    ],
  },
  {
    id: "contact",
    heading: "Contact for website questions",
    paragraphs: [
      `For website-related questions about these terms, contact the clinic using the phone number published on ${siteConfig.name}.`,
      "Where an email address is published on the website, you may also use that address for non-urgent website enquiries.",
    ],
  },
];
