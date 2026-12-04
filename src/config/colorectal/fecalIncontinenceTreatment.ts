import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const fecalIncontinenceTreatmentContent = {
  slug: "fecal-incontinence-treatment",
  directoryTitle: "Fecal Incontinence",
  title: "Fecal Incontinence Assessment and Care",
  eyebrow: "Pelvic floor and bowel control",
  summary:
    "Fecal incontinence is involuntary loss of stool or gas. It can be distressing and is more common than many people think. This guide outlines causes, assessment and care discussions with Dr. Imran Abdullah Khan.",
  seo: {
    metaTitle: "Fecal Incontinence Care",
    metaDescription:
      "Understand fecal incontinence causes, symptoms and when specialist colorectal assessment may help at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/fecal-incontinence.jpg",
    alt: "Illustration supporting fecal incontinence care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is fecal incontinence?",
    paragraphs: [
      "Fecal incontinence means leaking stool, mucus or wind when you do not intend to. Severity ranges from occasional smearing when passing gas to complete loss of control.",
      "People often delay seeking help because of embarrassment. Effective assessment can identify contributing factors — from muscle injury to diarrhoea — and outline realistic management plans.",
      "Dr. Imran Abdullah Khan approaches fecal incontinence discreetly at The Surgeon House. After history and examination, he discusses conservative measures, further tests and surgical options when they may be relevant.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "How it may present",
    supportingText:
      "Symptoms vary and may change over time:",
    items: [
      "Leakage of stool or mucus after bowel movements",
      "Soiling of underwear without awareness",
      "Urgent need to reach a toilet with little warning",
      "Inability to hold wind without soiling",
      "Needing to wear pads for protection",
      "Avoiding social activities because of fear of leakage",
    ],
    note: "Sudden incontinence with neurological symptoms, severe pain or fever needs urgent medical attention.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Continence depends on sphincter muscles, nerves, stool consistency and rectal capacity. Many factors can contribute.",
    items: [
      {
        title: "Childbirth injury",
        body: "Tears or muscle stretching during delivery can affect sphincter strength in some women.",
      },
      {
        title: "Prior anorectal surgery",
        body: "Operations near the sphincter — including fistula or haemorrhoid surgery — may influence control in selected cases.",
      },
      {
        title: "Diarrhoea or loose stools",
        body: "Liquid stool is harder to control than formed stool. Treating bowel habit can improve symptoms.",
      },
      {
        title: "Rectal prolapse or rectocele",
        body: "Structural problems that alter how stool is stored or evacuated may contribute to soiling.",
      },
      {
        title: "Nerve or neurological conditions",
        body: "Diabetes, spinal conditions or other nerve disorders can affect sensation and muscle coordination.",
      },
      {
        title: "Age-related changes",
        body: "Weakening of pelvic support and sphincter tone may play a role alongside other factors.",
      },
    ],
    riskNote:
      "Multiple causes often overlap. Assessment aims to address what is treatable first.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "If incontinence affects daily life, sleep, work or confidence, a clinical review is appropriate — regardless of when it started.",
      "Seek prompt care for new incontinence with rectal bleeding, weight loss, neurological weakness or after recent surgery with worsening control.",
      "Dr. Imran Abdullah Khan provides a confidential assessment at The Surgeon House and explains investigations and management options clearly.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How fecal incontinence is assessed",
    supportingText:
      "Assessment combines symptom review, examination and targeted tests when they change management.",
    items: [
      {
        title: "Medical history",
        body: "Pattern of leakage, stool consistency, childbirth and surgical history, medicines, neurological symptoms and impact on quality of life.",
      },
      {
        title: "Clinical examination",
        body: "Assessment of the anus, perineum and pelvic floor tone. Internal examination may help evaluate sphincter defects when appropriate.",
      },
      {
        title: "Further tests when needed",
        body: "Endoscopy for diarrhoea or bleeding, imaging of sphincter injury, anorectal physiology tests or ultrasound may be discussed depending on findings.",
      },
    ],
    note: "Which investigations are available is confirmed in consultation; this page does not list facility-specific equipment.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "A stepped approach often starts with bowel habit optimisation and pelvic floor therapies before procedural or surgical options.",
    items: [
      {
        title: "Conservative and supportive care",
        body: "Diet and medicines to firm stools, treating diarrhoea or constipation, skin care, continence products and pelvic floor physiotherapy may improve symptoms for many people. Dr. Imran Abdullah Khan often begins here while clarifying contributing causes.",
      },
      {
        title: "Anorectal physiology / manometry testing",
        body: "Investigations that measure sphincter strength, sensation and coordination help explain why leakage occurs. When they change the treatment plan, they may be arranged or referred after clinical review — not every patient requires formal physiology testing.",
      },
      {
        title: "Sacral nerve stimulation (SNS)",
        body: "A device that stimulates nerves controlling the bowel and sphincter, used for selected patients when conservative therapy has not been enough. Assessment usually includes trial stimulation before a permanent implant is considered.",
      },
      {
        title: "Sphincter repair",
        body: "Surgical repair of injured internal or external sphincter muscle — often after obstetric tears — when defect and symptoms support an operation. Timing and technique follow examination and any imaging discussed in consultation.",
      },
      {
        title: "Injectable bulking agents",
        body: "Material injected around the anal canal to narrow the passage and reduce passive soiling in suitable cases. It is a less invasive option than major sphincter reconstruction for some patients.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "Understanding incontinence procedures",
    paragraphs: [
      "Sacral nerve stimulation involves staged testing followed, when appropriate, by implantation of a small neurostimulator. Dr. Imran Abdullah Khan outlines candidacy, what the trial involves and long-term follow-up needs.",
      "Sphincter repair rebuilds muscle continuity when a defect is identified. Recovery includes pelvic floor rehabilitation and stool-consistency guidance.",
      "Bulking injections are typically day-case procedures. Benefits and limitations are discussed honestly so expectations align with your symptom pattern.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is fecal incontinence just a normal part of ageing?",
        answer:
          "It becomes more common with age but is not something you must accept without help. Many causes are treatable or manageable.",
      },
      {
        question: "Will I need surgery?",
        answer:
          "Not necessarily. Many people improve with bowel-habit treatment and pelvic floor therapy. Surgery or nerve stimulation is considered when assessment supports it.",
      },
      {
        question: "Can childbirth-related injury be treated?",
        answer:
          "Yes, when sphincter damage is identified. Repair or other options may be discussed depending on findings and timing since injury.",
      },
      {
        question: "How confidential is assessment?",
        answer:
          "Incontinence is discussed routinely in colorectal clinics. Appointments aim to be respectful, private and focused on practical solutions.",
      },
      {
        question: "Could my leakage be from haemorrhoids or prolapse?",
        answer:
          "Soiling can be linked to prolapse, mucus discharge or poor wiping due to piles. Examination clarifies contributing factors.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Topics often reviewed alongside incontinence.",
    slugs: [
      "dyssynergic-defecation",
      "rectal-prolapse-treatment",
      "constipation-treatment",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss bowel control concerns",
    supportingText:
      "For discreet assessment of fecal incontinence, contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "fi-sacral-nerve",
      topic: "Sacral nerve stimulation",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "fi-sphincter-repair",
      topic: "Sphincter repair",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "fi-bulking",
      topic: "Injectable bulking agents",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "fi-manometry",
      topic: "Anorectal physiology / manometry",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;