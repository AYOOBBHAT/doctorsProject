import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const umbilicalHerniaContent = {
  slug: "umbilical-hernia",
  directoryTitle: "Umbilical Hernia",
  title: "Umbilical Hernia",
  eyebrow: "Abdominal wall hernia",
  summary:
    "An umbilical hernia is a weakness at or near the navel where tissue can push outward. This guide covers adult care considerations and how assessment may proceed at The Surgeon House.",
  seo: {
    metaTitle: "Umbilical Hernia",
    metaDescription:
      "Understand umbilical hernia symptoms, adult vs paediatric considerations, and when repair may be discussed with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/umbilical-hernia.jpg",
    alt: "Illustration supporting umbilical hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is an umbilical hernia?",
    paragraphs: [
      "An umbilical hernia appears as a soft bulge at or beside the umbilicus (navel). It forms when there is a gap in the abdominal wall at this natural weak point, allowing fat or, less often, bowel to protrude.",
      "In infants, many small umbilical hernias close as the child grows. Adult umbilical hernias behave differently — they rarely close on their own and may enlarge over time, especially with raised abdominal pressure.",
      "Dr. Imran Abdullah Khan assesses adult umbilical hernias as part of hernia care. Paediatric management is typically guided by children’s surgical pathways; this page focuses on adult evaluation and repair discussions.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Context",
    heading: "Adult and paediatric considerations",
    supportingText:
      "Age changes how umbilical hernias are watched and when repair is considered.",
    items: [
      {
        title: "Infants and young children",
        body: "Many small congenital umbilical hernias close spontaneously in early childhood. Paediatric teams decide if and when repair is needed — this is outside routine adult clinic pathways.",
      },
      {
        title: "Adults",
        body: "Adult defects are usually acquired or persistent. They may contain fat (epiplocele) or bowel and often warrant repair when symptomatic, enlarging, or difficult to reduce.",
      },
      {
        title: "Paraumbilical hernias",
        body: "Defects just beside the navel are closely related and assessed in a similar way.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "Adults with umbilical hernias may notice:",
    items: [
      "A bulge at or near the navel",
      "Discomfort or aching, especially when coughing or lifting",
      "A bulge that becomes more obvious when standing",
      "Tenderness if the contents are irritated",
      "Rarely, severe pain, redness or vomiting if contents become trapped",
    ],
    note: "A painful, tense, irreducible umbilical bulge needs urgent assessment.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Anything that weakens the umbilical area or raises abdominal pressure can contribute.",
    items: [
      {
        title: "Raised abdominal pressure",
        body: "Obesity, pregnancy, chronic cough and heavy straining are common associates in adults.",
      },
      {
        title: "Prior weakness at the umbilicus",
        body: "A childhood defect that never fully closed may present later in life.",
      },
      {
        title: "Previous surgery near the navel",
        body: "Prior laparoscopic port sites or other incisions can occasionally contribute to nearby weakness.",
      },
    ],
    riskNote:
      "Small asymptomatic findings still deserve clinical review so you understand warning signs and timing of repair.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "See a surgeon for a new navel bulge, increasing size, discomfort, or difficulty reducing the hernia.",
      "Seek emergency care for severe pain, skin colour change over the bulge, or vomiting.",
      "Dr. Imran Abdullah Khan can confirm the diagnosis and outline next steps for assessment of an adult umbilical hernia.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How umbilical hernias are diagnosed",
    supportingText:
      "Examination is usually enough. Imaging is reserved for uncertain or complex cases.",
    items: [
      {
        title: "Clinical examination",
        body: "Inspection and gentle palpation of the umbilicus, often standing and lying.",
      },
      {
        title: "Ultrasound when needed",
        body: "Can help if the bulge is subtle or to distinguish other soft-tissue lumps.",
      },
      {
        title: "CT in selected cases",
        body: "Sometimes used when multiple defects or complex abdominal wall issues are suspected.",
      },
    ],
    note: "Scans are arranged through diagnostic facilities when they add useful planning information.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Adult umbilical hernias that cause symptoms or are enlarging are often considered for elective repair. The appropriate approach depends on defect size, contents and overall health — and is decided after clinical assessment.",
    items: [
      {
        title: "Watchful waiting (selected cases)",
        body: "Very small, soft, easily reduced hernias with minimal symptoms may be observed with clear advice — decided individually.",
      },
      {
        title: "Open repair (general approach)",
        body: "Surgeons often repair umbilical defects through an incision at the navel. Whether mesh is used depends on the size of the gap and the quality of the surrounding tissue.",
      },
      {
        title: "Minimally invasive repair (general approach)",
        body: "Depending on the hernia and the patient’s circumstances, surgeons may also consider a keyhole technique. Not every umbilical hernia is suited to that option.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How repair is planned",
    paragraphs: [
      "Whatever method is chosen, the usual goals are to return protruding tissue and close or reinforce the defect securely. Mesh is commonly discussed for larger adult defects because it can help reduce recurrence risk — recommendations remain individual.",
      "Incision choice, mesh use if proposed, and aftercare are explained during consent once a plan is agreed.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Activity limits, especially avoiding heavy lifting early on, support healing of the repair. Guidance is tailored to the technique used.",
      "Report fever, wound problems, increasing pain or a returning bulge. Follow-up checks healing and answers practical questions.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText: "Repair is generally elective, but risks still matter.",
    items: [
      {
        title: "Wound and infection risks",
        body: "Umbilical skin folds can harbour bacteria; careful wound care matters.",
      },
      {
        title: "Recurrence",
        body: "Hernias can return, especially with large defects, obesity or ongoing strain.",
      },
      {
        title: "Seroma or discomfort",
        body: "Fluid collections or local discomfort can occur while tissues settle.",
      },
    ],
    note: "Emergency complications of untreated hernias (incarceration) are uncommon but serious — know the warning signs.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Will an adult umbilical hernia go away without surgery?",
        answer:
          "Usually not. Unlike many infant hernias, adult defects rarely close spontaneously.",
      },
      {
        question: "Is this the same as a childhood umbilical hernia?",
        answer:
          "The location is similar, but adult management differs. Childhood cases are typically followed in paediatric pathways.",
      },
      {
        question: "Do I need mesh?",
        answer:
          "It depends on defect size and tissue quality. Larger adult repairs often use mesh; smaller ones may not. Your surgeon explains the recommendation for you.",
      },
      {
        question: "Can it be repaired laparoscopically?",
        answer:
          "In general, some adult umbilical hernias can be considered for a keyhole approach when anatomy allows. Many are still repaired through an open incision. Suitability is never automatic and depends on clinical findings.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Related abdominal wall hernia topics.",
    slugs: ["ventral-hernia", "incisional-hernia", "laparoscopic-hernia-surgery"],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss an umbilical bulge with the clinic",
    supportingText:
      "Contact The Surgeon House to arrange assessment with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "umbilical-open-repair",
      topic: "Open umbilical hernia repair",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "umbilical-lap-repair",
      topic: "Laparoscopic umbilical hernia repair",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
