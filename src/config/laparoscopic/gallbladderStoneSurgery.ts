import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const gallbladderStoneSurgeryContent = {
  slug: "gallbladder-stone-surgery",
  directoryTitle: "Gallbladder Stone Surgery",
  title: "Gallbladder Stone Surgery",
  eyebrow: "Laparoscopic gallbladder care",
  summary:
    "Gallstones can cause pain, infection or bile-duct problems. This guide explains symptoms, evaluation and laparoscopic cholecystectomy discussions with Dr. Imran Abdullah Khan.",
  seo: {
    metaTitle: "Gallbladder Stone Surgery",
    metaDescription:
      "Understand gallstones, warning symptoms and how laparoscopic gallbladder removal may be discussed with Dr. Imran Abdullah Khan at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/gallbladder-stone.jpg",
    alt: "Illustration supporting gallbladder stone surgery information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What are gallstones?",
    paragraphs: [
      "Gallstones are hardened deposits that form in the gallbladder — a small organ under the liver that stores bile to help digest fats. Stones may be made mainly of cholesterol, bilirubin pigments, or a mix of both.",
      "Many people have gallstones without symptoms. Problems arise when a stone blocks the gallbladder outlet or migrates into the bile ducts, causing pain, inflammation or jaundice.",
      "When surgery is advised, the usual treatment is cholecystectomy — removal of the gallbladder. Dr. Imran Abdullah Khan often discusses a laparoscopic approach when it is appropriate for the case.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Classification",
    heading: "Types of gallstones",
    supportingText:
      "Knowing stone type and where they sit helps explain symptoms and investigation choices.",
    items: [
      {
        title: "Cholesterol stones",
        body: "The most common type. They form when bile contains excess cholesterol relative to the substances that keep it dissolved.",
      },
      {
        title: "Pigment stones",
        body: "Formed mainly from bilirubin. More often linked with certain blood or liver conditions that raise bilirubin levels.",
      },
      {
        title: "Symptomatic vs silent stones",
        body: "Silent stones cause no symptoms and may only need observation. Symptomatic stones — biliary colic, cholecystitis or duct obstruction — usually prompt a treatment conversation.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "When gallstones cause trouble, people often describe:",
    items: [
      "Sudden, severe pain in the upper right or central abdomen (biliary colic)",
      "Pain that may radiate to the right shoulder or back",
      "Pain after fatty or large meals",
      "Nausea or vomiting",
      "Bloating or indigestion that feels different from usual reflux",
      "Fever with abdominal pain (possible gallbladder infection)",
      "Yellowing of the eyes or skin, dark urine or pale stools (possible bile-duct blockage)",
    ],
    note: "Fever, jaundice or relentless pain needs urgent assessment — these can signal infection or duct obstruction.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Gallstones form when the balance of substances in bile changes, or when the gallbladder does not empty well.",
    items: [
      {
        title: "Body weight and rapid weight change",
        body: "Higher body weight and rapid weight loss are both associated with a greater chance of stones.",
      },
      {
        title: "Age, sex and pregnancy",
        body: "Risk rises with age. Female sex hormones and pregnancy can increase stone formation in some people.",
      },
      {
        title: "Diet and activity",
        body: "Diets high in saturated fat and low in fibre, plus low physical activity, are linked with higher risk.",
      },
      {
        title: "Family history and medical conditions",
        body: "A family tendency, diabetes and certain liver or blood disorders can contribute.",
      },
    ],
    riskNote:
      "Having risk factors does not mean you will develop symptomatic stones. Persistent biliary-type pain still deserves clinical review.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult a surgeon",
    paragraphs: [
      "Arrange a consultation if you have repeated upper abdominal pain suggestive of biliary colic, or if imaging has already shown gallstones and symptoms continue.",
      "Seek urgent care for severe pain lasting many hours, fever, jaundice, confusion or inability to keep fluids down — these may indicate cholecystitis, cholangitis or pancreatitis.",
      "Dr. Imran Abdullah Khan reviews your history and imaging, explains whether gallbladder removal is appropriate, and discusses laparoscopic cholecystectomy when it fits your situation.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How gallstones are evaluated",
    supportingText:
      "Evaluation starts with history and examination. Imaging and blood tests clarify stone location and complications.",
    items: [
      {
        title: "Abdominal ultrasound",
        body: "Often the first test for gallbladder stones and signs of inflammation.",
      },
      {
        title: "Blood tests",
        body: "Liver enzymes, bilirubin and inflammatory markers help look for duct obstruction or infection.",
      },
      {
        title: "Further imaging when needed",
        body: "MRCP, CT or endoscopic ultrasound may be used if duct stones or other complications are suspected. These investigations are arranged through appropriate facilities.",
      },
    ],
    note: "ERCP, when required for duct stones, is typically performed by endoscopy teams at suitable centres — distinct from the cholecystectomy itself.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Silent stones may be observed. Symptomatic or complicated gallstone disease usually leads to a discussion about removing the gallbladder.",
    items: [
      {
        title: "Laparoscopic cholecystectomy",
        body: "The gallbladder is removed through small abdominal incisions using a camera and instruments. This is the approach Dr. Imran Abdullah Khan commonly discusses for suitable symptomatic gallstone disease.",
      },
      {
        title: "Open cholecystectomy",
        body: "A larger incision may be needed if anatomy is difficult, inflammation is severe, or laparoscopy cannot be completed safely.",
      },
      {
        title: "Non-surgical measures",
        body: "Medicines to dissolve stones are rarely useful and are reserved for selected people who cannot have surgery. Diet changes may ease mild symptoms but do not reliably clear stones.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How laparoscopic cholecystectomy works",
    paragraphs: [
      "Under general anaesthesia, several small ports are placed. The abdomen is gently inflated so the gallbladder and surrounding structures can be seen clearly.",
      "The cystic duct and artery are identified and secured, then the gallbladder is freed from the liver bed and removed. A drain is used only when the surgeon judges it helpful.",
      "If the view is unsafe — for example in severe inflammation — the plan may change to a subtotal approach or open surgery. Safety guides every step.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Most people return to light activity gradually. Fat tolerance can vary for a period after gallbladder removal; dietary advice is individual.",
      "Seek advice for fever, increasing pain, jaundice, persistent vomiting or wound concerns. Follow-up confirms healing and answers questions about work and exercise.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Do all gallstones need surgery?",
        answer:
          "No. Asymptomatic stones are often watched. Surgery is usually considered when stones cause pain, inflammation, pancreatitis or duct problems.",
      },
      {
        question: "Can I live without a gallbladder?",
        answer:
          "Yes. Bile still reaches the intestine from the liver. Some people notice looser stools or fat sensitivity for a while; many adapt well.",
      },
      {
        question: "Will stones come back after cholecystectomy?",
        answer:
          "Stones cannot reform in a removed gallbladder. Rarely, stones can form in the bile ducts later for other reasons — that is a different situation.",
      },
      {
        question: "Is laparoscopic removal always possible?",
        answer:
          "Usually it is preferred when safe, but difficult anatomy or severe inflammation may require open surgery or a modified laparoscopic plan.",
      },
      {
        question: "What if a stone is in the bile duct?",
        answer:
          "Duct stones may need endoscopic clearance (ERCP) arranged through an appropriate facility, sometimes before or after gallbladder removal. Your surgeon explains the sequence for your case.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Related laparoscopic and HPB topics that may sit alongside gallbladder care.",
    slugs: ["hpb-surgery", "laparoscopic-appendectomy", "acid-reflux-surgery"],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss gallstone symptoms with the clinic",
    supportingText:
      "For assessment of biliary pain or known gallstones, contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "gallbladder-lap-cholecystectomy",
      topic: "Laparoscopic cholecystectomy",
      reason:
        "Listed under approved Laparoscopic Surgery speciality procedures (Laparoscopic Gallbladder Surgery).",
      status: "approved",
    },
    {
      id: "gallbladder-open-cholecystectomy",
      topic: "Open cholecystectomy",
      reason:
        "Described as safety alternative when laparoscopy unsuitable; not a volume or outcome claim.",
      status: "approved",
    },
    {
      id: "gallbladder-ercp-arrangement",
      topic: "ERCP for bile-duct stones",
      reason:
        "Investigation/treatment arranged through other facilities — distinguished from procedures performed by Dr. Imran.",
      status: "approved",
    },
    {
      id: "gallbladder-robotic",
      topic: "Robotic cholecystectomy",
      reason:
        "Pending separate confirmation. Remains excluded from public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
