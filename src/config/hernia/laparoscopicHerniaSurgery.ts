import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const laparoscopicHerniaSurgeryContent = {
  slug: "laparoscopic-hernia-surgery",
  directoryTitle: "Laparoscopic Hernia Surgery",
  title: "Laparoscopic Hernia Surgery",
  eyebrow: "Minimally invasive hernia care",
  summary:
    "Laparoscopic hernia repair uses small incisions and a camera to reinforce weak areas of the abdominal wall. This guide explains when a keyhole approach may be discussed — without promising it suits every patient.",
  seo: {
    metaTitle: "Laparoscopic Hernia Surgery",
    metaDescription:
      "Learn how laparoscopic hernia repair works, when it may be considered, and how assessment guides the approach with Dr. Imran Abdullah Khan at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/laparoscopic-hernia-surgery.jpg",
    alt: "Illustration supporting laparoscopic hernia surgery information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the approach",
    heading: "What is laparoscopic hernia surgery?",
    paragraphs: [
      "A hernia is a weakness or gap in the abdominal wall (or diaphragm) through which tissue can push. Repair aims to return contents to a safer position and strengthen the defect so recurrence risk is reduced.",
      "In laparoscopic (keyhole) repair, the surgeon works through several small ports with a camera for a magnified view. Mesh is often used to reinforce the repair when appropriate. This differs from open repair, which uses a larger incision over the hernia.",
      "Laparoscopic repair is not suitable for every hernia or every patient. Prior surgery, infection, very large defects, emergency strangulation, or other factors may favour an open approach. Dr. Imran Abdullah Khan recommends a plan after examining you and reviewing imaging when needed.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Where it applies",
    heading: "Hernias often discussed for keyhole repair",
    supportingText:
      "Suitability depends on type, size, symptoms and surgical history — not on preference alone.",
    items: [
      {
        title: "Inguinal (groin) hernias",
        body: "Common in adults. Selected groin hernias may be repaired laparoscopically when anatomy and clinical findings support a safe keyhole plan.",
      },
      {
        title: "Ventral and umbilical hernias",
        body: "Defects in the front of the abdominal wall may be candidates for laparoscopic reinforcement in carefully chosen cases.",
      },
      {
        title: "Selected incisional hernias",
        body: "Some hernias at prior incision sites can be approached laparoscopically; complex or very large defects may need a different strategy, including abdominal wall reconstruction planning. See the reconstruction guide linked below for that pathway.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common hernia symptoms",
    supportingText: "People seeking hernia assessment often describe:",
    items: [
      "A bulge in the groin or abdomen that may enlarge with standing or straining",
      "Aching, pressure or discomfort at the site",
      "Symptoms that worsen with coughing, lifting or exercise",
      "A bulge that reduces when lying down (not always)",
      "In urgent cases: severe pain, redness, vomiting or a bulge that will not reduce",
    ],
    note: "Sudden severe pain, vomiting, or a tender irreducible bulge needs emergency care — this can signal trapped or compromised bowel.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Hernias develop when pressure and tissue weakness overcome the strength of the abdominal wall.",
    items: [
      {
        title: "Increased abdominal pressure",
        body: "Chronic cough, constipation, heavy lifting and obesity raise pressure against the wall.",
      },
      {
        title: "Tissue weakness",
        body: "Ageing, smoking, poor nutrition, pregnancy and prior surgery can weaken supportive layers.",
      },
      {
        title: "Anatomical pathways",
        body: "Natural openings such as the inguinal canal are common sites for groin hernias.",
      },
    ],
    riskNote:
      "Risk factors help explain why hernias form; they do not decide the repair technique on their own.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek assessment",
    paragraphs: [
      "Arrange a surgical opinion for a new or enlarging bulge, persistent discomfort, or a hernia already diagnosed on examination or imaging.",
      "Seek emergency care for severe pain, vomiting, fever, or a bulge that becomes tense and will not reduce — these may indicate incarceration or strangulation.",
      "Dr. Imran Abdullah Khan discusses whether observation, open repair or laparoscopic repair fits your situation after clinical review.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How hernias are evaluated",
    supportingText:
      "Most abdominal wall hernias are diagnosed clinically. Imaging is added when the picture is unclear or planning is complex.",
    items: [
      {
        title: "History and examination",
        body: "Discussion of symptoms, prior surgery and activity, with examination standing and lying when appropriate.",
      },
      {
        title: "Ultrasound or CT when helpful",
        body: "May clarify an occult hernia, define defect size or assess multiple defects. Arranged through appropriate facilities.",
      },
      {
        title: "Fitness for surgery",
        body: "Overall health, smoking status and infection risk inform timing and approach.",
      },
    ],
    note: "Imaging choices are individual. Not every straightforward hernia needs a scan before repair.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Options range from watchful waiting in selected asymptomatic hernias to planned repair when symptoms or risk justify surgery.",
    items: [
      {
        title: "Observation",
        body: "Some small, minimally symptomatic hernias may be monitored with advice on warning signs — decided case by case.",
      },
      {
        title: "Laparoscopic repair",
        body: "When suitable, repair is performed through small ports with camera guidance and, commonly, mesh reinforcement. Dr. Imran Abdullah Khan may discuss this for selected inguinal and ventral hernias listed under approved laparoscopic hernia care.",
      },
      {
        title: "Open repair",
        body: "A direct incision over the hernia remains appropriate for many patients, emergencies, or when laparoscopy is unsafe or impractical.",
      },
    ],
  },
  comparison: {
    id: "open-vs-laparoscopic",
    eyebrow: "Comparing approaches",
    heading: "Open surgery vs laparoscopic hernia repair",
    paragraphs: [
      "In laparoscopic (keyhole) repair, the surgeon works through several small ports with a camera for a magnified view. This differs from open repair, which uses a larger incision over the hernia.",
      "Laparoscopic repair is not suitable for every hernia or every patient. Prior surgery, infection, very large defects, emergency strangulation, or other factors may favour an open approach. A direct incision remains appropriate for many patients, emergencies, or when laparoscopy is unsafe or impractical.",
      "Each approach has a role. Choice depends on hernia type, size, prior surgery, urgency and your health — not a one-size rule — and is recommended after examination and imaging when needed.",
    ],
    links: [
      {
        href: "/hernia-surgery/abdominal-wall-reconstruction",
        label: "Abdominal wall reconstruction guide",
      },
    ],
  },
  meshNote: {
    id: "mesh-in-repair",
    eyebrow: "Mesh",
    heading: "About mesh in hernia repair",
    paragraphs: [
      "Mesh is often used to reinforce the repair when appropriate. Mesh is common in adult repairs, but decisions are individual and alternatives are discussed when relevant.",
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How is laparoscopic hernia repair performed?",
    paragraphs: [
      "Under general anaesthesia, small ports are placed and the abdomen (or pre-peritoneal space, depending on plan) is viewed with a laparoscope. The hernia contents are reduced and the defect is reinforced, often with mesh positioned to cover the weakness.",
      "Exact technique varies by hernia type and surgical judgement. Named approaches are confirmed for your case in clinic rather than promised from a webpage.",
      "If the view is inadequate or findings are unexpected, conversion to an open incision can be the safer choice during the same operation.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery pace depends on hernia type, repair method and your general health. Written guidance covers wound care, lifting limits and when to seek help.",
      "Contact the clinic for fever, increasing pain, redness, wound discharge, persistent vomiting or a new bulge at the site. Follow-up confirms healing and answers questions about return to work and exercise.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "All hernia operations carry risks. Discussing them openly is part of informed consent.",
    items: [
      {
        title: "General surgical risks",
        body: "Bleeding, infection, anaesthetic reactions and blood clots can occur with any operation.",
      },
      {
        title: "Hernia-specific risks",
        body: "Recurrence, chronic discomfort, seroma (fluid collection), injury to nearby structures and mesh-related problems are possible depending on the repair.",
      },
      {
        title: "Approach-related considerations",
        body: "Laparoscopy adds port-site issues and the possibility of conversion to open surgery. Open repair involves a larger incision and its own wound risks.",
      },
    ],
    note: "Individual risk varies. Your consultation is the place for personalised discussion — not generic outcome guarantees.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is laparoscopic repair always better than open repair?",
        answer:
          "No. Each has roles. Choice depends on hernia type, size, prior surgery, urgency and your health — not a one-size rule.",
      },
      {
        question: "Will mesh always be used?",
        answer:
          "Mesh is common in adult repairs because it often lowers recurrence for many defect types, but decisions are individual. Alternatives are discussed when relevant.",
      },
      {
        question: "Can every hernia be fixed keyhole?",
        answer:
          "No. Some hernias and some patients are safer with open repair or a staged reconstruction plan.",
      },
      {
        question: "Is robotic surgery offered here?",
        answer:
          "This section describes laparoscopic and open hernia care. Robotic procedures are not advertised on these pages.",
      },
      {
        question: "What should I prepare before my visit?",
        answer:
          "Note when the bulge appeared, what worsens it, prior abdominal operations, and bring any ultrasound or CT reports if you have them.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Hernia hub, reconstruction planning, and type-specific guides commonly assessed in clinic.",
    slugs: [
      "hernia-hub",
      "abdominal-wall-reconstruction",
      "laparoscopic-surgery",
      "inguinal-hernia",
      "ventral-hernia",
      "umbilical-hernia",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss hernia repair options with the clinic",
    supportingText:
      "For assessment of a bulge or known hernia, contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "lap-hernia-inguinal",
      topic: "Laparoscopic inguinal hernia repair",
      reason:
        "Listed under approved Laparoscopic Surgery speciality (Laparoscopic Inguinal Hernia Surgery).",
      status: "approved",
    },
    {
      id: "lap-hernia-ventral",
      topic: "Laparoscopic ventral hernia repair",
      reason:
        "Listed under approved Laparoscopic Surgery speciality (Laparoscopic Ventral Hernia Surgery).",
      status: "approved",
    },
    {
      id: "lap-hernia-tep-tapp-ipom",
      topic: "Named techniques (TEP / TAPP / IPOM / eTEP)",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "lap-hernia-robotic",
      topic: "Robotic hernia surgery",
      reason:
        "Pending separate confirmation. Remains excluded from public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
