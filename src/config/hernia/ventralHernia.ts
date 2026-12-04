import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const ventralHerniaContent = {
  slug: "ventral-hernia",
  directoryTitle: "Ventral Hernia",
  title: "Ventral Hernia",
  eyebrow: "Abdominal wall hernia",
  summary:
    "“Ventral hernia” is a broad term for hernias through the front of the abdominal wall. It includes umbilical, epigastric and many incisional hernias. This guide explains the term and how assessment proceeds.",
  seo: {
    metaTitle: "Ventral Hernia",
    metaDescription:
      "Understand what ventral hernia means, how it relates to umbilical and incisional hernias, and when repair may be discussed with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/ventral-hernia.webp",
    alt: "Illustration supporting ventral hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the term",
    heading: "What is a ventral hernia?",
    paragraphs: [
      "A ventral hernia is a defect in the anterior (front) abdominal wall through which fat or bowel can protrude. Unlike groin (inguinal/femoral) hernias, ventral hernias sit on the belly itself.",
      "The term is an umbrella. Umbilical, epigastric (between breastbone and navel) and many incisional hernias are types of ventral hernia. Knowing the subtype helps plan repair.",
      "Dr. Imran Abdullah Khan assesses ventral hernias as part of hernia care and may discuss laparoscopic reinforcement for selected defects listed under approved laparoscopic ventral hernia surgery — never as a default for every case.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Subtypes",
    heading: "Common ventral hernia patterns",
    supportingText:
      "Location and history define the subtype more precisely than the umbrella label alone.",
    items: [
      {
        title: "Umbilical and paraumbilical",
        body: "At or beside the navel — see the dedicated Umbilical Hernia guide.",
      },
      {
        title: "Epigastric",
        body: "In the midline above the umbilicus, often small fatty hernias that can be painful.",
      },
      {
        title: "Incisional",
        body: "At a previous surgical scar — see Incisional Hernia for scar-specific detail.",
      },
      {
        title: "Spigelian and other uncommon sites",
        body: "Less common sidewall defects need careful examination and often imaging.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "Ventral hernias may cause:",
    items: [
      "A visible or palpable bulge on the abdomen",
      "Local pain or discomfort, especially with strain",
      "A bulge that reduces when lying flat",
      "Skin irritation over a prominent hernia",
      "Emergency features if contents become trapped: severe pain, redness, vomiting",
    ],
    note: "Any tense, painful, irreducible abdominal bulge needs urgent assessment.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Ventral defects reflect weak points — natural midline lines or surgical scars — plus pressure.",
    items: [
      {
        title: "Midline tissue weakness",
        body: "The linea alba can thin, allowing epigastric or umbilical defects.",
      },
      {
        title: "Prior surgery",
        body: "Incisions create scar pathways for incisional ventral hernias.",
      },
      {
        title: "Pressure and metabolic factors",
        body: "Obesity, pregnancy, chronic cough and smoking contribute to formation and recurrence risk.",
      },
    ],
    riskNote:
      "Multiple small ventral defects can coexist — examination and imaging look for that pattern when relevant.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Arrange assessment for a new abdominal bulge, progressive enlargement, or pain that limits activity.",
      "Seek emergency care for irreducible painful swelling or vomiting.",
      "Dr. Imran Abdullah Khan clarifies the subtype and discusses observation versus repair — open or laparoscopic when suitable.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How ventral hernias are diagnosed",
    supportingText:
      "Most are clinical diagnoses; imaging refines complex or occult defects.",
    items: [
      {
        title: "Examination standing and lying",
        body: "Maps bulge location relative to the umbilicus, midline and scars.",
      },
      {
        title: "Ultrasound or CT",
        body: "Helps when defects are small, multiple or planning mesh coverage.",
      },
      {
        title: "Subtype clarification",
        body: "Naming the hernia precisely (umbilical, incisional, epigastric) guides related reading and operative planning.",
      },
    ],
    note: "Scans are arranged through diagnostic facilities when they change management.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Treatment follows size, symptoms, skin quality and whether the hernia is primary or incisional.",
    items: [
      {
        title: "Observation for selected small hernias",
        body: "Minimally symptomatic defects may be watched with warning-sign education — case by case.",
      },
      {
        title: "Open repair",
        body: "Direct repair with or without mesh remains appropriate for many ventral hernias.",
      },
      {
        title: "Laparoscopic ventral hernia repair",
        body: "When suitable, keyhole mesh reinforcement may be discussed. This aligns with approved laparoscopic ventral hernia care for selected patients after assessment.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How repair is framed",
    paragraphs: [
      "Repair reduces contents and reinforces the defect with adequate coverage. Mesh is common for many adult ventral defects to lower recurrence risk.",
      "Large or complex ventral/incisional hernias may overlap with reconstruction planning — linked from related guides when relevant.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Activity progression and lifting limits depend on defect size and repair method. Written aftercare is provided.",
      "Contact the clinic for fever, wound issues, or a returning bulge. Follow-up confirms healing.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText: "Risks scale with defect size and tissue quality.",
    items: [
      {
        title: "Recurrence",
        body: "More likely with large defects, obesity and ongoing strain.",
      },
      {
        title: "Seroma and wound problems",
        body: "Fluid collections and infection can delay recovery.",
      },
      {
        title: "Mesh-related issues",
        body: "Rare but important complications include infection or chronic discomfort.",
      },
      {
        title: "Bowel injury",
        body: "Particularly relevant when adhesions from prior surgery are present.",
      },
    ],
    note: "Your consent discussion covers personalised risks — not generic success rates.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is ventral hernia a specific diagnosis?",
        answer:
          "It is a category. Your surgeon will usually refine it to umbilical, epigastric, incisional or another subtype.",
      },
      {
        question: "Is laparoscopic repair always used?",
        answer:
          "No. It is one option for selected patients. Open repair remains appropriate in many situations.",
      },
      {
        question: "How is this different from a groin hernia?",
        answer:
          "Groin hernias (inguinal/femoral) occur at the inguinal region; ventral hernias occur through the front abdominal wall.",
      },
      {
        question: "Do I need reconstruction?",
        answer:
          "Most ventral hernias do not. Reconstruction discussions are reserved for selected large or complex wall defects.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Subtype and approach guides that sit under this umbrella.",
    slugs: [
      "umbilical-hernia",
      "incisional-hernia",
      "laparoscopic-hernia-surgery",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss a ventral hernia with the clinic",
    supportingText:
      "Contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "ventral-lap-repair",
      topic: "Laparoscopic ventral hernia repair",
      reason:
        "Approved via Laparoscopic Surgery speciality default procedures.",
      status: "approved",
    },
    {
      id: "ventral-ipom-etep",
      topic: "Named ventral techniques (IPOM / eTEP)",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
