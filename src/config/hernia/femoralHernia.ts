import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const femoralHerniaContent = {
  slug: "femoral-hernia",
  directoryTitle: "Femoral Hernia",
  title: "Femoral Hernia",
  eyebrow: "Groin hernia",
  summary:
    "A femoral hernia is a groin hernia that passes into the upper thigh through the femoral canal. It is less common than inguinal hernia and deserves prompt assessment because of a higher risk of trapping bowel.",
  seo: {
    metaTitle: "Femoral Hernia",
    metaDescription:
      "Understand femoral hernia location, warning signs of incarceration, and why timely surgical assessment matters with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/femoral-hernia.jpg",
    alt: "Illustration supporting femoral hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is a femoral hernia?",
    paragraphs: [
      "A femoral hernia protrudes through the femoral canal — a small space at the top of the inner thigh, just below the inguinal ligament. The bulge may sit lower than a typical inguinal hernia.",
      "Femoral hernias are less common than inguinal hernias and are seen more often in women, though anyone can develop one. Because the canal is narrow, bowel that enters it is more prone to becoming trapped (incarcerated) or having its blood supply threatened (strangulated).",
      "For that reason, femoral hernias are usually repaired rather than observed for long periods once diagnosed. Dr. Imran Abdullah Khan confirms the diagnosis and discusses timely repair options after examination.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "How it differs",
    heading: "Femoral versus inguinal hernia",
    supportingText:
      "Both appear in the groin region but travel different pathways.",
    items: [
      {
        title: "Location",
        body: "Femoral hernias present lower, toward the upper inner thigh; inguinal hernias follow the inguinal canal.",
      },
      {
        title: "Risk profile",
        body: "The narrow femoral canal raises concern for incarceration compared with many inguinal hernias.",
      },
      {
        title: "Clinical overlap",
        body: "Distinguishing the two on examination can be difficult; imaging may help when the picture is unclear.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "Features may include:",
    items: [
      "A lump in the upper inner thigh or low groin",
      "Groin discomfort or a pulling sensation",
      "A lump that may be harder to feel when lying down",
      "Sudden severe pain, vomiting or a firm tender lump if bowel is trapped",
      "Sometimes vague groin pain without an obvious bulge",
    ],
    note: "Severe pain, vomiting, or a tense irreducible lump is an emergency — do not wait for a routine appointment.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Raised abdominal pressure and a wider femoral canal predisposition contribute.",
    items: [
      {
        title: "Sex and anatomy",
        body: "Femoral hernias are diagnosed more often in women, related to pelvic anatomy.",
      },
      {
        title: "Strain and pressure",
        body: "Pregnancy, chronic cough, constipation and heavy lifting may play roles.",
      },
      {
        title: "Ageing and weight change",
        body: "Tissue laxity and weight fluctuation can contribute over time.",
      },
    ],
    riskNote:
      "Because incarceration risk is relatively higher, “waiting to see” is less often advised once a femoral hernia is confirmed.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "Arrange prompt surgical assessment for any suspected femoral hernia or unexplained low-groin / upper-thigh lump.",
      "Seek emergency care immediately for severe pain, irreducible swelling, skin colour change or vomiting.",
      "Dr. Imran Abdullah Khan distinguishes femoral from inguinal hernias when possible and discusses timely repair.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How femoral hernias are diagnosed",
    supportingText:
      "Careful groin examination is the starting point; imaging clarifies uncertain cases.",
    items: [
      {
        title: "Clinical examination",
        body: "Assessment of both groins and the upper thighs, noting position relative to the inguinal ligament.",
      },
      {
        title: "Ultrasound",
        body: "Often helpful when the bulge is small or intermittent.",
      },
      {
        title: "CT in selected cases",
        body: "May be used in emergency settings or complex anatomy.",
      },
    ],
    note: "If strangulation is suspected clinically, treatment is not delayed for extensive elective imaging.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Because the femoral canal is narrow, confirmed femoral hernias are usually considered for planned repair rather than long observation — timing still depends on overall fitness and urgency.",
    items: [
      {
        title: "Prompt planned repair",
        body: "Elective repair is generally preferred over prolonged observation for confirmed femoral hernias in fit patients, given the higher risk of trapped bowel.",
      },
      {
        title: "Open repair (general approach)",
        body: "Surgeons commonly use a groin or low thigh incision to reduce the hernia and close or reinforce the femoral canal. Mesh may be considered when anatomy and tissue quality allow.",
      },
      {
        title: "Minimally invasive repair (general approach)",
        body: "Depending on the hernia and the patient’s circumstances, surgeons may consider a keyhole groin-hernia strategy. Choice depends on findings at assessment and is not assumed for every case.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How repair is framed",
    paragraphs: [
      "Whatever approach is used, the aim is to reduce any herniated tissue and secure the femoral canal so bowel cannot re-enter. Emergency operations for trapped bowel follow different urgency and risk profiles.",
      "Mesh use and incision choice depend on anatomy, contamination risk and surgical judgement — these details are explained during consent once a plan is agreed.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "After elective repair, gradual walking and limited heavy lifting support healing. Emergency repairs may involve longer recovery if bowel resection was required.",
      "Report fever, wound problems, inability to pass stool or gas as advised, or a returning lump.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "Risks include those of hernia surgery generally, plus concerns unique to the femoral canal.",
    items: [
      {
        title: "Incarceration or strangulation (untreated)",
        body: "Trapped bowel can lose blood supply — a key reason repair is not usually deferred indefinitely.",
      },
      {
        title: "Operative risks",
        body: "Bleeding, infection, recurrence and injury to nearby vessels or nerves can occur.",
      },
      {
        title: "Bowel resection in emergencies",
        body: "If bowel is non-viable, a segment may need removal, changing recovery significantly.",
      },
    ],
    note: "Elective repair in a stable patient generally carries lower risk than emergency surgery for strangulation.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "How is a femoral hernia different from an inguinal hernia?",
        answer:
          "It passes through the femoral canal into the upper thigh rather than along the inguinal canal. Position and risk profile differ.",
      },
      {
        question: "Can it be watched like some inguinal hernias?",
        answer:
          "Prolonged observation is less often advised because of higher incarceration risk, but fitness and timing are still individual.",
      },
      {
        question: "Are femoral hernias only in women?",
        answer:
          "They are more common in women but can occur in men as well.",
      },
      {
        question: "What warning signs need emergency care?",
        answer:
          "Sudden severe pain, a firm lump that will not reduce, vomiting, fever or skin colour change over the lump.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Related groin hernia topics.",
    slugs: [
      "inguinal-hernia",
      "laparoscopic-hernia-surgery",
      "complex-recurrent-hernia",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss a suspected femoral hernia",
    supportingText:
      "For urgent symptoms seek emergency care. For planned assessment, contact The Surgeon House.",
  },
  approvalFlags: [
    {
      id: "femoral-open-repair",
      topic: "Open femoral hernia repair",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "femoral-lap-repair",
      topic: "Laparoscopic femoral hernia repair",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
