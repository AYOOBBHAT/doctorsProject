import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const complexRecurrentHerniaContent = {
  slug: "complex-recurrent-hernia",
  directoryTitle: "Complex / Recurrent Hernia",
  title: "Complex / Recurrent Hernia",
  eyebrow: "Reoperative and complex wall defects",
  summary:
    "Complex or recurrent hernias need individualised planning. Prior repairs, defect size, infection history and overall health all shape the next steps — there is no single standard operation.",
  seo: {
    metaTitle: "Complex / Recurrent Hernia",
    metaDescription:
      "Understand why recurrent and complex hernias need tailored assessment, imaging and planning with Dr. Imran Abdullah Khan at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/complex-recurrent-hernia.jpeg",
    alt: "Illustration supporting complex and recurrent hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the challenge",
    heading: "What makes a hernia complex or recurrent?",
    paragraphs: [
      "A recurrent hernia returns after a previous repair. A complex hernia may be large, involve multiple defects, sit in scarred tissue, follow mesh complications, or coexist with loss of abdominal domain or infection concerns.",
      "These situations are not “failed patients” — scar, mesh position, tissue quality and ongoing strain all influence recurrence. Planning must account for what was done before and what tissues remain.",
      "Dr. Imran Abdullah Khan reviews prior operative notes when available, examines the abdominal wall carefully, and may involve staged care or abdominal wall reconstruction concepts for selected defects. Outcomes cannot be promised in advance.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Patterns",
    heading: "Situations that need careful planning",
    supportingText:
      "Complexity is defined by anatomy and history, not by a single label.",
    items: [
      {
        title: "Recurrence after mesh or suture repair",
        body: "The hernia returns beside, through or around previous reinforcement. Approach depends on where the mesh sits and whether infection is present.",
      },
      {
        title: "Large or multiple defects",
        body: "Wide gaps or Swiss-cheese patterns of weakness may need broader reinforcement strategies.",
      },
      {
        title: "Contaminated or infected fields",
        body: "Prior wound infection, fistula or exposed mesh changes timing and material choices substantially.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "People with complex or recurrent hernias may report:",
    items: [
      "Return of a bulge at or near a prior repair site",
      "Discomfort, pulling or instability of the abdominal wall",
      "Difficulty with clothing, posture or core activity",
      "Discharge, redness or chronic wound problems if mesh or infection issues exist",
      "Urgent pain, vomiting or an irreducible mass if bowel is trapped",
    ],
    note: "Any sudden change in a known complex hernia with pain or vomiting needs emergency review.",
  },
  causes: {
    id: "causes",
    eyebrow: "Why recurrence happens",
    heading: "Causes and risk factors",
    supportingText:
      "Recurrence and complexity have many contributors — often more than one.",
    items: [
      {
        title: "Tissue quality and strain",
        body: "Obesity, smoking, diabetes, malnutrition and heavy physical strain impair healing.",
      },
      {
        title: "Technical and anatomical factors",
        body: "Defect size, mesh overlap, unnoticed additional defects and scarred planes influence durability.",
      },
      {
        title: "Infection or mesh problems",
        body: "Infection can force mesh removal or staged reconstruction later.",
      },
      {
        title: "Prior multiple operations",
        body: "Each operation adds scar that changes future options.",
      },
    ],
    riskNote:
      "Understanding contributors guides optimisation before any further surgery is planned.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Seek review if a repaired hernia seems to have returned, if the wall feels unstable, or if wound problems persist after prior hernia surgery.",
      "Bring operative reports, mesh details if known, and previous imaging — they materially help planning.",
      "Dr. Imran Abdullah Khan explains whether further repair, watchful waiting, or a reconstruction-oriented plan is the safer conversation for your case.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How complex hernias are evaluated",
    supportingText:
      "Assessment is more detailed than for a first-time small hernia.",
    items: [
      {
        title: "Detailed surgical history",
        body: "Dates, approaches, mesh use, infections and previous recurrences.",
      },
      {
        title: "Cross-sectional imaging",
        body: "CT is often used to map defect size, mesh position and contents. Arranged through appropriate facilities.",
      },
      {
        title: "Optimisation review",
        body: "Smoking cessation, weight, nutrition, diabetes control and skin condition may need attention before elective reoperation.",
      },
    ],
    note: "Rushing reoperation without mapping the problem can increase further failure risk.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Plans are individual. Some people need staged care; others a single carefully planned repair.",
    items: [
      {
        title: "Optimisation and timing",
        body: "Treating infection, improving nutrition and reducing modifiable risks may come before definitive repair.",
      },
      {
        title: "Reoperative hernia repair",
        body: "Open or laparoscopic re-repair may be possible when tissues allow. Choice depends on prior approach and current anatomy.",
      },
      {
        title: "Abdominal wall reconstruction concepts",
        body: "Selected large or complex defects may need broader reconstruction strategies. See the Laparoscopic Abdominal Wall Reconstruction guide and the related speciality page for context.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How planning is framed",
    paragraphs: [
      "Reoperative surgery may take longer and carry higher risk than a first repair. The surgeon explains goals — durable coverage, symptom relief, infection control — and realistic limitations.",
      "Mesh type, plane of placement and whether component techniques are considered are confirmed only after assessment. Unsupported technique lists are avoided here pending individual confirmation.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery after complex repair is often longer and more supervised than after a simple first-time hernia operation. Activity progression is gradual.",
      "Wound checks, drain care when used, and long-term advice on strain reduction are part of follow-up. Report fever, wound drainage, or a new bulge promptly.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "Risk is higher than for straightforward primary hernias — honesty about that is essential.",
    items: [
      {
        title: "Further recurrence",
        body: "Even well-planned repairs can fail again in hostile tissue environments.",
      },
      {
        title: "Wound morbidity",
        body: "Infection, seroma, skin necrosis or prolonged wound care may occur.",
      },
      {
        title: "Mesh-related issues",
        body: "Infection, migration or chronic pain can complicate mesh use, especially in contaminated fields.",
      },
      {
        title: "Enterotomy or other injury",
        body: "Scarred planes raise the chance of bowel injury during adhesiolysis.",
      },
    ],
    note: "Shared decision-making weighs symptoms against these risks. Not every complex hernia should be operated immediately.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Why did my hernia come back?",
        answer:
          "Recurrence can relate to tissue quality, strain, infection, defect size or technical limits of the first repair. Reviewing prior details helps explain your situation.",
      },
      {
        question: "Can it be fixed laparoscopically again?",
        answer:
          "Sometimes, but prior mesh and scar often change the answer. Imaging and operative history guide feasibility.",
      },
      {
        question: "Will I need abdominal wall reconstruction?",
        answer:
          "Only selected large or complex defects need reconstruction-level planning. Many recurrences are managed with focused re-repair.",
      },
      {
        question: "Should I stop smoking before surgery?",
        answer:
          "Yes if you smoke — smoking impairs wound healing and raises complication risk. Your team will advise on timing.",
      },
      {
        question: "Can you guarantee this repair will last?",
        answer:
          "No responsible surgeon can guarantee durability. The aim is a carefully planned repair with realistic expectations and follow-up.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Related complex wall and hernia topics.",
    slugs: [
      "incisional-hernia",
      "abdominal-wall-reconstruction",
      "ventral-hernia",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss a complex or recurrent hernia",
    supportingText:
      "Bring prior reports if available and contact The Surgeon House for a consultation.",
  },
  approvalFlags: [
    {
      id: "complex-component-separation",
      topic: "Component separation / TAR techniques",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "complex-mesh-types",
      topic: "Specific mesh brands or planes",
      reason:
        "Pending separate confirmation. Specific brands/planes remain unnamed — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
