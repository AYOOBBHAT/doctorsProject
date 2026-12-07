import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const incisionalHerniaContent = {
  slug: "incisional-hernia",
  directoryTitle: "Incisional Hernia",
  title: "Incisional Hernia",
  eyebrow: "Post-surgical abdominal wall hernia",
  summary:
    "An incisional hernia forms at the site of a previous surgical incision when the abdominal wall fails to heal in a solid layer. This guide explains symptoms, risk factors and repair planning.",
  seo: {
    metaTitle: "Incisional Hernia",
    metaDescription:
      "Learn how incisional hernias relate to prior surgery, warning symptoms, and how repair may be discussed with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/incisional-hernia-surgery.jpeg",
    alt: "Illustration supporting incisional hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is an incisional hernia?",
    paragraphs: [
      "After an abdominal operation, the muscle and fascia layers are closed. If that repair weakens or gaps, tissue can push through along the old scar — an incisional hernia.",
      "It may appear months or years after surgery as a bulge under or beside the scar that enlarges with standing or straining. Size ranges from small to very large.",
      "Because the tissues are already scarred, repair planning differs from a first-time groin hernia. Dr. Imran Abdullah Khan assesses defect size, prior wound problems and overall health before discussing options.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "People with incisional hernias often describe:",
    items: [
      "A bulge along or near a surgical scar",
      "Aching, pulling or a sense of weakness in the wall",
      "Bulge that enlarges when coughing or standing",
      "Skin thinning or discomfort over a large hernia",
      "Severe pain, redness or vomiting if contents become trapped",
    ],
    note: "A newly painful, tense, irreducible bulge at a scar needs urgent care.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Anything that impairs scar healing or raises tension on the closure can contribute.",
    items: [
      {
        title: "Wound healing problems",
        body: "Infection, haematoma, poor nutrition and smoking impair fascial healing.",
      },
      {
        title: "Patient factors",
        body: "Obesity, diabetes, steroid use and chronic cough increase risk.",
      },
      {
        title: "Surgical factors",
        body: "Emergency surgery, large incisions and technical tension on closure are associated in some series — individual stories vary.",
      },
    ],
    riskNote:
      "An incisional hernia is not automatically anyone’s “fault.” Assessment focuses on safe next steps.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Arrange review for a new bulge at a scar, progressive enlargement, or discomfort that limits activity.",
      "Seek emergency care for irreducible painful swelling, skin changes or vomiting.",
      "Bring details of the original operation if known. Dr. Imran Abdullah Khan explains whether repair, optimisation first, or reconstruction-level planning is appropriate.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How incisional hernias are diagnosed",
    supportingText:
      "Examination identifies most bulges; imaging maps complex or large defects.",
    items: [
      {
        title: "Clinical examination",
        body: "Inspection of the scar standing and lying, noting reducibility and skin quality.",
      },
      {
        title: "CT mapping when helpful",
        body: "Defines defect width, contents and any additional weaknesses — especially before major repair.",
      },
      {
        title: "Review of prior records",
        body: "Operative notes and wound history guide mesh and approach decisions.",
      },
    ],
    note: "Imaging is arranged through appropriate facilities when it changes the plan.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Small symptomatic defects and large complex ones sit on different ends of the planning spectrum. The appropriate approach depends on scar anatomy, defect size and the patient’s overall health.",
    items: [
      {
        title: "Optimisation before elective repair",
        body: "Weight advice, smoking cessation and skin care may improve the chance of a durable result before any operation is planned.",
      },
      {
        title: "Open or minimally invasive repair (general approaches)",
        body: "Depending on the hernia and the patient’s circumstances, surgeons may consider open repair or a keyhole technique, often with mesh to reinforce the scarred wall when that is judged appropriate. Suitability is individual — not every incisional hernia fits the same method.",
      },
      {
        title: "Complex reconstruction pathways",
        body: "Very large or hostile-field hernias may need laparoscopic abdominal wall reconstruction planning — see that guide and the related speciality page.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How repair is framed",
    paragraphs: [
      "In general, repair aims to reduce contents and reinforce the scarred defect with adequate overlap of healthy tissue or mesh when used.",
      "Prior mesh, infection or multiple scars can change the operation substantially. Consent covers a realistic range of findings rather than a single promised technique.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Lifting limits and wound care are emphasised because the wall has already failed once. Recovery length varies with defect size and method.",
      "Report fever, wound drainage, increasing pain or a returning bulge. Long-term strain reduction advice supports durability.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "Incisional hernia repair carries meaningful risk — especially when defects are large.",
    items: [
      {
        title: "Recurrence",
        body: "Scarred tissue and ongoing strain mean recurrence remains possible.",
      },
      {
        title: "Wound complications",
        body: "Infection, seroma and delayed healing are more common than in some primary groin repairs.",
      },
      {
        title: "Mesh problems",
        body: "Infection or exposure of mesh may require further procedures.",
      },
      {
        title: "Bowel injury",
        body: "Adhesions from prior surgery raise the risk of enterotomy during repair.",
      },
    ],
    note: "Emergency repair of strangulated incisional hernias carries higher risk than planned elective surgery.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Why did a hernia form in my scar?",
        answer:
          "The healed incision is a relative weak point. Healing problems, strain and patient factors can open a gap over time.",
      },
      {
        question: "Can a binder cure it?",
        answer:
          "Support garments may ease comfort temporarily but do not repair the fascial defect.",
      },
      {
        question: "Is keyhole repair always possible?",
        answer:
          "No. Scar density, defect size and prior mesh often influence whether a keyhole approach is practical. Many incisional hernias are still planned as open repairs after assessment.",
      },
      {
        question: "Will this become an abdominal wall reconstruction?",
        answer:
          "Only selected large or complex cases. Many incisional hernias are managed with focused mesh reinforcement.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Related post-surgical and complex wall topics.",
    slugs: [
      "complex-recurrent-hernia",
      "ventral-hernia",
      "abdominal-wall-reconstruction",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss an incisional hernia with the clinic",
    supportingText:
      "Contact The Surgeon House to arrange assessment with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "incisional-lap-repair",
      topic: "Laparoscopic incisional hernia repair",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "incisional-open-mesh",
      topic: "Open mesh incisional repair",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
