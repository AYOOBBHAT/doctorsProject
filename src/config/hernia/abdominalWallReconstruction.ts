import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const abdominalWallReconstructionContent = {
  slug: "abdominal-wall-reconstruction",
  directoryTitle: "Laparoscopic Abdominal Wall Reconstruction",
  title: "Laparoscopic Abdominal Wall Reconstruction",
  eyebrow: "Complex abdominal wall care",
  summary:
    "Laparoscopic abdominal wall reconstruction (AWR) describes planned keyhole operations for selected large or complex abdominal wall defects. This page explains the concept and links to the related speciality — without duplicating competing claims.",
  seo: {
    metaTitle: "Laparoscopic Abdominal Wall Reconstruction",
    metaDescription:
      "Learn when laparoscopic abdominal wall reconstruction enters the conversation for complex hernias, how evaluation works, and how it relates to The Surgeon House AWR speciality.",
  },
  heroImage: {
    src: "/images/specialities/laparoscopic-abdominal-wall-reconstruction.png",
    alt: "Illustration supporting laparoscopic abdominal wall reconstruction care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the role",
    heading: "What is laparoscopic abdominal wall reconstruction?",
    paragraphs: [
      "Laparoscopic abdominal wall reconstruction is not a single operation. It is a planning framework for restoring support when defects are large, recurrent, contaminated, or associated with major loss of normal wall integrity — often using minimally invasive approaches when suitable.",
      "Many hernias are treated with focused repair. AWR becomes relevant when standard mesh reinforcement alone is unlikely to restore a durable, functional wall — for example after multiple failed repairs or with very wide defects.",
      "The Surgeon House lists Laparoscopic Abdominal Wall Reconstruction as a speciality. This hernia-section page explains the patient-facing concept and when referral-level planning may be discussed. Specific reconstructive techniques are confirmed individually and are not advertised as a menu of guaranteed procedures.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "When AWR is considered",
    heading: "Situations that may need reconstruction planning",
    supportingText:
      "AWR is selective — most hernias never need it.",
    items: [
      {
        title: "Large incisional or recurrent hernias",
        body: "Wide gaps or repeated failures may need broader myofascial mobilisation and reinforcement strategies.",
      },
      {
        title: "Loss of domain",
        body: "When a large portion of abdominal contents lives permanently in the hernia sac, returning them safely requires careful staged planning.",
      },
      {
        title: "Hostile or contaminated fields",
        body: "Infection, fistula or prior mesh complications change timing, materials and staging.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Symptoms that lead to AWR discussions",
    supportingText: "People considered for reconstruction often report:",
    items: [
      "A large or progressive abdominal bulge after prior surgery",
      "Back or core discomfort and difficulty with posture or clothing",
      "Recurrent hernias despite previous repairs",
      "Chronic wound or mesh problems",
      "Impact on breathing comfort or mobility in very large defects",
    ],
    note: "Symptom severity alone does not decide AWR — anatomy and risk must align.",
  },
  causes: {
    id: "causes",
    eyebrow: "Context",
    heading: "Why complex wall failure develops",
    supportingText:
      "Complex defects accumulate from tissue failure, prior operations and systemic factors.",
    items: [
      {
        title: "Multiple prior operations",
        body: "Each laparotomy or hernia repair adds scar and can enlarge the problem.",
      },
      {
        title: "Patient biology",
        body: "Obesity, smoking, diabetes and malnutrition impair durable healing.",
      },
      {
        title: "Infection and mesh failure",
        body: "Infected mesh or wound breakdown may leave larger defects than the original hernia.",
      },
    ],
    riskNote:
      "Optimising modifiable factors is often as important as the eventual operation.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Ask for a complex hernia / AWR opinion when defects are large, recurrent, associated with mesh problems, or when previous surgeons have suggested reconstruction.",
      "Bring prior operative notes, mesh details and imaging discs if available.",
      "Dr. Imran Abdullah Khan can explain whether focused re-repair or reconstruction-oriented planning is the safer conversation, and how that relates to the Laparoscopic Abdominal Wall Reconstruction speciality pathway.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How candidates are evaluated",
    supportingText:
      "Evaluation is methodical — imaging and optimisation before any major reconstruction.",
    items: [
      {
        title: "History of all prior abdominal surgery",
        body: "Including infections, mesh explants and emergency operations.",
      },
      {
        title: "CT mapping of the wall",
        body: "Measures defect width, muscle position and contents. Arranged through imaging facilities.",
      },
      {
        title: "Fitness and risk review",
        body: "Cardiopulmonary reserve, nutrition, smoking and glycaemic control influence timing.",
      },
    ],
    note: "Not every large bulge is best served by immediate major reconstruction.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Options span optimisation, focused repair and selected reconstruction strategies.",
    items: [
      {
        title: "Prehabilitation and staging",
        body: "Weight, smoking, infection control and skin management may precede definitive surgery.",
      },
      {
        title: "Focused complex hernia repair",
        body: "Some defects are still best treated with carefully planned mesh reinforcement without full reconstructive mobilisation.",
      },
      {
        title: "Reconstruction-level surgery",
        body: "When indicated, operations aim to restore midline support and durable coverage. Exact techniques are confirmed after assessment — named component-separation methods are not listed as a public menu here pending confirmation.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How AWR is discussed",
    paragraphs: [
      "Consent for reconstruction covers a longer operation, meaningful wound risk and a recovery measured in stages rather than days. Goals focus on durability and function, not cosmetic perfection.",
      "For speciality overview context, see Laparoscopic Abdominal Wall Reconstruction under Specialities. This hernia-section page remains educational and planning-oriented rather than a duplicate speciality landing page.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery after major wall reconstruction is typically longer than after a simple hernia repair. Drains, binders and staged activity plans may be used when appropriate.",
      "Close follow-up watches for seroma, wound separation and early recurrence signs. Long-term lifestyle advice supports the repair.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "AWR carries higher stakes than routine hernia repair — transparent counselling is essential.",
    items: [
      {
        title: "Wound morbidity",
        body: "Infection, skin necrosis, seroma and prolonged wound care are significant concerns.",
      },
      {
        title: "Recurrence or bulge",
        body: "Even after reconstruction, the wall can weaken again.",
      },
      {
        title: "Systemic complications",
        body: "Longer anaesthesia and larger operations increase cardiopulmonary and clotting risks.",
      },
      {
        title: "Mesh and enterotomy risks",
        body: "Hostile fields raise the chance of bowel injury and mesh-related problems.",
      },
    ],
    note: "Shared decision-making may conclude that observation or a lesser procedure is wiser than major reconstruction for some patients.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is AWR the same as a normal hernia repair?",
        answer:
          "No. It refers to more extensive planning and operations for selected complex defects, not routine small hernias.",
      },
      {
        question: "Do I automatically need AWR if my hernia is recurrent?",
        answer:
          "No. Many recurrences are treated with focused re-repair. Reconstruction is reserved for selected anatomy.",
      },
      {
        question: "How is this page different from the AWR speciality page?",
        answer:
          "The speciality page is the practice area overview. This page sits inside Hernia Surgery to explain the concept alongside related hernia guides and to cross-link that speciality.",
      },
      {
        question: "Are specific reconstruction techniques listed here?",
        answer:
          "Named advanced techniques are not published as a guaranteed offering until confirmed for public education. Discussion happens in clinic after imaging review.",
      },
      {
        question: "Is robotic reconstruction advertised?",
        answer:
          "No. Robotic claims are excluded from this section.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Complex hernia topics and the existing AWR speciality.",
    slugs: [
      "complex-recurrent-hernia",
      "incisional-hernia",
      "ventral-hernia",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss complex wall reconstruction",
    supportingText:
      "Contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "awr-component-separation",
      topic: "Component separation / TAR / progressive pneumoperitoneum",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "awr-mesh-products",
      topic: "Specific mesh products or biologic meshes",
      reason:
        "Pending separate confirmation. Specific brands/products remain unnamed in public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
    {
      id: "awr-robotic",
      topic: "Robotic AWR",
      reason:
        "Pending separate confirmation. Remains excluded from public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
