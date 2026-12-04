import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const analWartsTreatmentContent = {
  slug: "anal-warts-treatment",
  directoryTitle: "Anal Warts",
  title: "Anal Warts Treatment",
  eyebrow: "Anorectal skin lesions",
  summary:
    "Anal warts are benign growths in the anal area, often linked to human papillomavirus (HPV). This guide covers symptoms, assessment and treatment discussions with Dr. Imran Abdullah Khan in a respectful, clinical tone.",
  seo: {
    metaTitle: "Anal Warts Treatment",
    metaDescription:
      "Understand anal wart symptoms, assessment and care options that may be discussed at The Surgeon House with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/anal-warts.jpg",
    alt: "Illustration supporting anal warts care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What are anal warts?",
    paragraphs: [
      "Anal warts (condylomata acuminata) are fleshy growths on the skin or lining of the anus and perianal area. They are usually caused by certain strains of HPV and are not cancer, though persistent HPV infection is linked to other anogenital conditions.",
      "Warts may be few and small, or multiply and cluster. Some people have no symptoms; others notice itching, discomfort or concern about appearance.",
      "Dr. Imran Abdullah Khan assesses perianal lesions at The Surgeon House. He explains findings, discusses removal or topical options when appropriate, and addresses when broader colorectal follow-up may be needed.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Possible symptoms",
    supportingText:
      "Presentation varies. You may have one or several of the following:",
    items: [
      "Small cauliflower-like bumps around the anus",
      "Itching or irritation in the anal area",
      "Bleeding with wiping if warts are fragile",
      "Discomfort during bowel movements",
      "Concern about new lumps after sexual contact",
      "Warts inside the anal canal without obvious external lumps",
    ],
    note: "New lumps, pain, ulceration or persistent bleeding should be examined to exclude other diagnoses, including inflammatory or malignant conditions.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and context",
    supportingText:
      "HPV transmission is the main factor. Not everyone exposed develops visible warts.",
    items: [
      {
        title: "HPV infection",
        body: "Certain low-risk HPV types commonly cause anogenital warts. High-risk types are associated with other conditions and may warrant surveillance elsewhere in the GI tract.",
      },
      {
        title: "Sexual contact",
        body: "Anal intercourse and skin-to-skin contact in the genital area are typical routes of spread. Non-sexual spread is uncommon but documented.",
      },
      {
        title: "Immune status",
        body: "Weakened immunity may be associated with more extensive or recurrent warts.",
      },
      {
        title: "Coexisting anorectal conditions",
        body: "Haemorrhoids, fissures or skin tags can coexist; examination clarifies what requires treatment.",
      },
    ],
    riskNote:
      "Vaccination against HPV may reduce risk of some infections. It does not treat existing warts but may be discussed in broader preventive care.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Arrange review for new perianal lumps, spreading lesions, symptoms that affect comfort, or warts that return after prior treatment.",
      "Seek prompt assessment if you notice ulceration, severe pain, bleeding that is not minor, or lesions that change rapidly in appearance.",
      "Dr. Imran Abdullah Khan provides discreet examination and discusses treatment and partner-notification guidance in line with clinical standards.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How anal warts are assessed",
    supportingText:
      "Diagnosis is usually clinical. Biopsy is considered when appearance is atypical.",
    items: [
      {
        title: "Medical history",
        body: "Symptom duration, sexual history as relevant, prior treatments, immune conditions and medicines.",
      },
      {
        title: "Clinical examination",
        body: "Inspection of the perianal skin and, when appropriate, internal examination with a proctoscope to map warts in the anal canal.",
      },
      {
        title: "Biopsy or swabs when needed",
        body: "If diagnosis is uncertain or a lesion looks unusual, biopsy may be advised. Swabs for HPV typing are not always required for routine care.",
      },
    ],
    note: "Screening for other sexually transmitted infections may be coordinated with primary care or sexual health services.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "The goal is to remove symptomatic warts and reduce recurrence. Multiple sessions are sometimes needed.",
    items: [
      {
        title: "Prescription topical treatments",
        body: "Creams or solutions applied to warts to stimulate local immune clearance or destroy tissue — suited to small external lesions when you can follow the application schedule. Dr. Imran Abdullah Khan prescribes when this approach fits burden and anatomy.",
      },
      {
        title: "Laser ablation",
        body: "Focused light energy destroys wart tissue layer by layer, often for clustered or internal warts when topical care is impractical. Usually performed with anaesthesia appropriate to the area treated.",
      },
      {
        title: "Surgical excision",
        body: "Cutting away warts with a scalpel or snips under local or regional anaesthesia in clinic, or under general anaesthesia when warts are numerous or deep in the anal canal.",
      },
      {
        title: "Excision under anaesthesia",
        body: "Operating-room removal for extensive internal or external disease, allowing thorough inspection of the anal canal and comfortable completion of treatment in one session when clinical findings support it.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "Understanding wart removal",
    paragraphs: [
      "Topical regimens may continue for several weeks with clinic review to check progress and skin tolerance.",
      "Laser and surgical excision aim to clear visible disease while protecting surrounding tissue. Dr. Imran Abdullah Khan explains the setting — clinic or theatre — and aftercare for your burden of warts.",
      "Because HPV can persist after visible warts are treated, follow-up appointments look for recurrence and adjust treatment early.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Follow-up and recurrence",
    paragraphs: [
      "Mild soreness and discharge can follow treatment. Aftercare instructions cover hygiene, activity and when to seek help for heavy bleeding or infection signs.",
      "HPV can persist after warts are removed, so new lesions may appear. Scheduled follow-up helps treat recurrences early.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Are anal warts sexually transmitted?",
        answer:
          "They are usually linked to HPV spread through intimate skin contact. Clinical care focuses on treatment and prevention of complications.",
      },
      {
        question: "Do warts mean I will get anal cancer?",
        answer:
          "Common wart-associated HPV types differ from high-risk types linked to cancer. Unusual or persistent lesions still deserve proper assessment and biopsy when needed.",
      },
      {
        question: "Can warts go away without treatment?",
        answer:
          "Some warts regress spontaneously. Many persist or spread. Treatment is discussed when they cause symptoms, grow, or you prefer active removal.",
      },
      {
        question: "Will one treatment be enough?",
        answer:
          "Often more than one session is needed, especially for internal or numerous warts. Follow-up plans are individual.",
      },
      {
        question: "Should partners be informed?",
        answer:
          "Clinical teams can advise on general HPV transmission. Partner notification is a personal and public-health discussion guided by local standards.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Other anorectal conditions with overlapping symptoms.",
    slugs: [
      "anorectal-polyps",
      "anal-fissure-treatment",
      "piles-treatment",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss anal wart assessment",
    supportingText:
      "For discreet review of perianal lesions, contact The Surgeon House to arrange consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "warts-laser",
      topic: "Laser ablation for anal warts",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Educational explanation retained; suitability remains individual.",
      status: "approved",
    },
    {
      id: "warts-surgical-excision",
      topic: "Surgical excision under anaesthesia",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "warts-topical",
      topic: "Prescription topical wart therapies",
      reason:
        "Confirmed as part of care pathways he discusses and uses when appropriate. Educational wording retained.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;