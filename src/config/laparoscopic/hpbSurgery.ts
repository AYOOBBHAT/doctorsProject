import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const hpbSurgeryContent = {
  slug: "hpb-surgery",
  directoryTitle: "HPB Surgery",
  title: "HPB Surgery",
  eyebrow: "Liver, pancreas and biliary care",
  summary:
    "Hepato-pancreato-biliary (HPB) surgery covers conditions of the liver, pancreas, gallbladder and bile ducts. This guide explains when specialist surgical assessment may help.",
  seo: {
    metaTitle: "HPB Surgery",
    metaDescription:
      "An introduction to hepato-pancreato-biliary conditions and when surgical assessment with Dr. Imran Abdullah Khan may be appropriate at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/hpb-surgery.jpg",
    alt: "Illustration supporting HPB surgery care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the field",
    heading: "What is HPB surgery?",
    paragraphs: [
      "HPB stands for hepato-pancreato-biliary — care focused on the liver (hepato), pancreas (pancreato) and biliary system (gallbladder and bile ducts).",
      "These organs sit deep in the upper abdomen and work together to digest fats, regulate blood sugar and process nutrients. Disease here can be benign or malignant and may need medical, endoscopic or surgical input — often in combination.",
      "Dr. Imran Abdullah Khan provides surgical assessment for selected HPB concerns as part of gastrointestinal practice at The Surgeon House. Complex cancer resections or highly specialised procedures are discussed honestly, and care may involve multidisciplinary teams or referral when that serves you better.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Scope of care",
    heading: "Conditions that may need HPB review",
    supportingText:
      "Not every HPB problem needs an operation. Assessment clarifies what is going on and which pathway fits.",
    items: [
      {
        title: "Gallbladder and bile-duct disease",
        body: "Complicated gallstones, bile-duct obstruction, cholangitis or selected biliary cysts may need surgical or combined endoscopic–surgical planning.",
      },
      {
        title: "Pancreatic conditions",
        body: "Certain cysts, chronic pancreatitis complications or tumours may warrant surgical discussion after imaging and specialist review.",
      },
      {
        title: "Liver lesions",
        body: "Benign or malignant liver findings are evaluated carefully. Surgery is only one of several possible approaches depending on type, size and location.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "HPB conditions present in different ways. Symptoms that may prompt evaluation include:",
    items: [
      "Upper abdominal pain or discomfort, sometimes radiating to the back",
      "Jaundice (yellow eyes or skin), dark urine or pale stools",
      "Unexplained weight loss or loss of appetite",
      "Nausea, vomiting or early fullness",
      "Fever with abdominal pain (possible infection of the biliary tree)",
      "New diabetes or poorly explained digestive change in some pancreatic diseases",
    ],
    note: "These symptoms have many causes. Assessment sorts serious from less urgent problems — do not self-diagnose from a list alone.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Causes vary widely across HPB disease — from gallstones to inflammation, infection or tumours.",
    items: [
      {
        title: "Gallstones and obstruction",
        body: "Stones can block the gallbladder or bile ducts, leading to pain, infection or pancreatitis.",
      },
      {
        title: "Inflammation",
        body: "Pancreatitis or cholangitis may follow obstruction, alcohol, certain medicines or other triggers.",
      },
      {
        title: "Growths and tumours",
        body: "Benign cysts or tumours, and cancers of the pancreas, bile ducts or liver, need careful characterisation before any treatment plan.",
      },
      {
        title: "Metabolic and lifestyle factors",
        body: "Obesity, metabolic syndrome and alcohol use can contribute to fatty liver disease and some pancreatic risks.",
      },
    ],
    riskNote:
      "Risk factors guide awareness, not destiny. Persistent jaundice, severe pain or unexplained weight loss always deserves timely review.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult a surgeon",
    paragraphs: [
      "Seek urgent care for deep jaundice with fever, severe abdominal pain, confusion or vomiting that prevents hydration — these can signal biliary infection or acute pancreatitis.",
      "Arrange a specialist opinion when imaging shows a liver, pancreatic or biliary abnormality, when gallstone disease is complicated, or when your physician recommends a surgical view.",
      "Dr. Imran Abdullah Khan reviews findings, explains whether surgery is among the options, and coordinates with other specialists when endoscopy, oncology or hepatology input is needed.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How HPB conditions are evaluated",
    supportingText:
      "Evaluation is stepwise. Many tests are arranged through hospitals or diagnostic centres rather than performed in clinic.",
    items: [
      {
        title: "Blood tests",
        body: "Liver enzymes, bilirubin, tumour markers where relevant, and inflammatory markers.",
      },
      {
        title: "Ultrasound, CT or MRI / MRCP",
        body: "Imaging maps the liver, pancreas and ducts. MRCP is particularly useful for bile-duct anatomy.",
      },
      {
        title: "Endoscopic studies",
        body: "EUS or ERCP may be advised for diagnosis or duct clearance. These are arranged through appropriate endoscopy facilities.",
      },
    ],
    note: "Investigation choice is individual. Results are interpreted together — not in isolation from your symptoms and history.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Plans range from observation and medicines to endoscopy or surgery. The right path depends on the diagnosis.",
    items: [
      {
        title: "Medical and supportive care",
        body: "Infection control, nutritional support and management of pancreatitis or cholangitis often come first in acute settings.",
      },
      {
        title: "Endoscopic interventions",
        body: "Duct clearance, stenting or drainage procedures may be performed by endoscopy teams at suitable centres when anatomy allows.",
      },
      {
        title: "Surgical options",
        body: "Selected gallbladder, biliary, pancreatic or liver operations may be discussed when surgery is the appropriate modality. Approach — laparoscopic or open — depends on disease and safety. Specific technique suitability is confirmed case by case.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How surgical planning works",
    paragraphs: [
      "If an operation is advised, the surgeon explains the goal — for example removing a diseased gallbladder, addressing a duct problem, or resecting a lesion — and the expected incision approach.",
      "HPB operations can be straightforward or highly complex. Pre-operative optimisation, imaging review and, where relevant, multidisciplinary discussion help set a safe plan.",
      "You will receive clear information about risks, alternatives and recovery expectations before consenting. Unsupported promises about outcomes are not part of responsible counselling.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery length and diet advice depend entirely on the procedure performed and your general health. Written guidance is tailored after surgery.",
      "Report fever, increasing pain, jaundice, wound problems or inability to eat and drink as advised. Scheduled follow-up reviews healing and any pending pathology or imaging results.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Does every liver or pancreatic finding need surgery?",
        answer:
          "No. Many lesions are observed or treated non-operatively. Surgery is reserved for selected diagnoses after careful evaluation.",
      },
      {
        question: "What does “multidisciplinary” mean here?",
        answer:
          "It means surgeons, gastroenterologists, radiologists and other specialists may share recommendations so your plan reflects more than one viewpoint — especially for tumours.",
      },
      {
        question: "Are all HPB operations laparoscopic?",
        answer:
          "Not always. Some procedures suit keyhole surgery; others need an open approach for safety or completeness. The choice is individual.",
      },
      {
        question: "Will tests be done at The Surgeon House?",
        answer:
          "Clinical assessment happens in consultation. Many scans and endoscopic procedures are arranged through hospitals or diagnostic facilities.",
      },
      {
        question: "How should I prepare for my appointment?",
        answer:
          "Bring prior imaging reports and discs if available, blood results, medicine lists and a brief timeline of symptoms. This makes the visit more productive.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Gallbladder disease and GI cancer topics often overlap with HPB discussions.",
    slugs: [
      "gallbladder-stone-surgery",
      "gi-cancer-surgery",
      "laparoscopic-appendectomy",
    ],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss an HPB concern with the clinic",
    supportingText:
      "For surgical assessment of liver, pancreas or biliary findings, contact The Surgeon House to arrange a consultation.",
  },
  approvalFlags: [
    {
      id: "hpb-subtotal-cholecystectomy",
      topic: "Laparoscopic subtotal cholecystectomy",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "hpb-cbd-exploration",
      topic: "Laparoscopic CBD exploration",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "hpb-cystogastrostomy",
      topic: "Laparoscopic cystogastrostomy",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "hpb-hydatid",
      topic: "Laparoscopic hydatid cyst surgery",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "hpb-cancer-resections",
      topic: "Open HPB cancer resections",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
