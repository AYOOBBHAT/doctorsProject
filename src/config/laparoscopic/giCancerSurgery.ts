import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const giCancerSurgeryContent = {
  slug: "gi-cancer-surgery",
  directoryTitle: "GI Cancer Surgery",
  title: "GI Cancer Surgery",
  eyebrow: "Gastrointestinal oncology surgery",
  summary:
    "Surgery is one part of care for some gastrointestinal cancers. This guide explains the surgeon’s role within multidisciplinary treatment — without implying that every cancer needs an operation.",
  seo: {
    metaTitle: "GI Cancer Surgery",
    metaDescription:
      "Understand how surgery fits into gastrointestinal cancer care, when a surgical opinion helps, and how evaluation proceeds with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/gi-cancer-surgery.webp",
    alt: "Illustration supporting GI cancer surgery information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the role of surgery",
    heading: "What is GI cancer surgery?",
    paragraphs: [
      "Gastrointestinal (GI) cancers arise in organs of the digestive tract — including the oesophagus, stomach, small bowel, colon, rectum, and sometimes nearby organs involved in digestion. Each cancer type has its own staging and treatment pathway.",
      "Surgery may remove a tumour, relieve obstruction, or support diagnosis. It is rarely the only treatment: chemotherapy, radiotherapy, immunotherapy or endoscopic therapy may be used before, after, or instead of an operation depending on stage and fitness.",
      "Dr. Imran Abdullah Khan provides surgical assessment for selected GI cancers as part of care at The Surgeon House. Plans are individual. Many decisions are made with oncology and gastroenterology colleagues so surgery, when used, fits a wider strategy.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Where cancers arise",
    heading: "Common GI cancer sites discussed",
    supportingText:
      "Site and stage drive every recommendation. This overview is educational — not a list of guaranteed operations.",
    items: [
      {
        title: "Upper GI cancers",
        body: "Oesophageal and stomach cancers may need endoscopic therapy, surgery, systemic treatment or combinations based on stage and location.",
      },
      {
        title: "Lower GI cancers",
        body: "Colon and rectal cancers often involve surgical resection when appropriate, coordinated with oncology pathways. Colorectal-focused guides are also available under Colorectal Surgery.",
      },
      {
        title: "Other digestive tumours",
        body: "Selected small-bowel, duodenal or junctional tumours require tailored evaluation. Not all are treated surgically first-line.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Symptoms that warrant review",
    supportingText:
      "Cancer symptoms overlap with many benign conditions. Persistent or progressive changes deserve assessment:",
    items: [
      "Unexplained weight loss or loss of appetite",
      "Difficulty swallowing or food sticking",
      "Persistent abdominal pain or vomiting",
      "Black stools, rectal bleeding or anaemia",
      "Change in bowel habit lasting weeks",
      "Jaundice or a new abdominal lump",
    ],
    note: "These signs do not mean cancer. They do mean you should not ignore them — early evaluation helps whatever the cause.",
  },
  causes: {
    id: "causes",
    eyebrow: "Risk context",
    heading: "Causes and risk factors",
    supportingText:
      "Most GI cancers develop through a mix of genetic susceptibility, age and environmental factors.",
    items: [
      {
        title: "Age and family history",
        body: "Risk rises with age. Strong family histories or known genetic syndromes change screening advice.",
      },
      {
        title: "Lifestyle factors",
        body: "Tobacco, excess alcohol, obesity and diets low in fibre are linked with higher risk for several GI cancers.",
      },
      {
        title: "Chronic conditions",
        body: "Long-standing reflux with Barrett’s changes, H. pylori–related gastritis, IBD and cirrhosis are examples of conditions that may elevate risk for specific sites.",
      },
    ],
    riskNote:
      "Having risk factors is not a diagnosis. Screening and symptom review remain the practical next steps.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult a surgeon",
    paragraphs: [
      "See a physician promptly for red-flag digestive symptoms. If cancer is suspected or confirmed, oncology pathways usually guide staging tests.",
      "A surgical consultation is useful when imaging or endoscopy shows a tumour that might be resectable, when obstruction needs relief, or when your oncology team requests a surgical opinion.",
      "Dr. Imran Abdullah Khan explains whether an operation is among the options, what it would involve, and how it would coordinate with other treatments — or when non-surgical care is more appropriate.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How GI cancers are evaluated",
    supportingText:
      "Staging defines extent of disease before major treatment decisions. Tests are arranged through hospitals and diagnostic services.",
    items: [
      {
        title: "Endoscopy with biopsy",
        body: "Direct visualisation and tissue sampling of the oesophagus, stomach or bowel confirm the diagnosis.",
      },
      {
        title: "Cross-sectional imaging",
        body: "CT, MRI or PET-CT (when indicated) maps local extent and looks for spread.",
      },
      {
        title: "Multidisciplinary review",
        body: "Surgeons, oncologists, radiologists and pathologists often share recommendations so treatment order is coherent.",
      },
    ],
    note: "Surgery is not automatic after a cancer diagnosis. Stage, fitness and tumour biology decide the sequence.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Modern GI cancer care is multimodal. Surgery is one tool among several.",
    items: [
      {
        title: "Non-surgical oncology treatments",
        body: "Chemotherapy, radiotherapy, immunotherapy or targeted drugs may shrink tumours, treat microscopic disease or be the main therapy when surgery is not suitable.",
      },
      {
        title: "Endoscopic therapy",
        body: "Early lesions may be removable endoscopically at appropriate centres, avoiding or delaying major surgery.",
      },
      {
        title: "Surgical resection or palliative procedures",
        body: "When appropriate, operations remove the tumour with a margin of healthy tissue and relevant lymph nodes, or relieve blockage. Laparoscopic or open approaches depend on site and safety. Suitability is confirmed case by case.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How surgical care is planned",
    paragraphs: [
      "If resection is advised, the surgeon explains which organ segments would be removed, whether a join (anastomosis) or temporary stoma might be needed, and the likely incision approach.",
      "Pre-operative optimisation — nutrition, anaemia correction, smoking cessation and fitness — improves readiness. Some patients receive neoadjuvant (pre-surgery) therapy first.",
      "Consent discussions cover benefits, risks and alternatives frankly. Outcome percentages and survival statistics are not published on this page; those conversations belong in clinic with your full staging information.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery depends on the operation and whether further oncology treatment is planned. Diet advancement, wound care and activity guidance are individualised.",
      "Pathology results guide whether additional therapy is recommended. Report fever, wound issues, inability to eat, or new severe pain promptly. Long-term surveillance schedules are set by your treating team.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Does every GI cancer need surgery?",
        answer:
          "No. Some cancers are treated primarily with medicines, radiation or endoscopy. Others are not operable. Recommendations follow stage and fitness.",
      },
      {
        question: "Is keyhole surgery always used?",
        answer:
          "Laparoscopic approaches are used when they allow a safe, complete cancer operation. Open surgery remains appropriate in many situations.",
      },
      {
        question: "Will I need chemotherapy as well?",
        answer:
          "Often yes for many GI cancers, either before or after surgery — but not always. Oncology colleagues guide that decision.",
      },
      {
        question: "How quickly should treatment start?",
        answer:
          "Timing balances urgency with completing staging and optimisation. Your team explains the recommended sequence for your case.",
      },
      {
        question: "Can I get a second opinion?",
        answer:
          "Yes. Complex cancer decisions often benefit from more than one specialist view. Bring imaging and pathology reports to make the visit useful.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "HPB disease and colorectal guides may be relevant depending on tumour site.",
    slugs: ["hpb-surgery", "acid-reflux-surgery", "achalasia-cardia"],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss a surgical oncology opinion",
    supportingText:
      "For a surgical view on a diagnosed or suspected GI cancer, contact The Surgeon House to arrange a consultation.",
  },
  approvalFlags: [
    {
      id: "gi-cancer-oesophagectomy",
      topic: "Oesophagectomy (including laparoscopic-assisted)",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "gi-cancer-gastrectomy",
      topic: "Gastrectomy for stomach cancer",
      reason: "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "gi-cancer-outcomes",
      topic: "Cancer survival / outcome statistics",
      reason:
        "Pending separate confirmation. Intentionally omitted from public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
    {
      id: "gi-cancer-robotic",
      topic: "Robotic GI cancer surgery",
      reason:
        "Pending separate confirmation. Remains excluded from public copy — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
