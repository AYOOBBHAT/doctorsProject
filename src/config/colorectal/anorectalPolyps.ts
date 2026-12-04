import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const anorectalPolypsContent = {
  slug: "anorectal-polyps",
  directoryTitle: "Anorectal Polyps",
  title: "Anorectal Polyps",
  eyebrow: "Rectal and anal growths",
  summary:
    "Polyps are growths on the lining of the bowel or anal canal. Most are benign, but assessment matters. This guide explains symptoms, evaluation and when surgery may be discussed with Dr. Imran Abdullah Khan.",
  seo: {
    metaTitle: "Anorectal Polyps",
    metaDescription:
      "Learn about anorectal polyp symptoms, assessment and when removal or follow-up may be discussed at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/anorectal-polyps.jpg",
    alt: "Illustration supporting anorectal polyps care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding polyps",
    heading: "What are anorectal polyps?",
    paragraphs: [
      "A polyp is a projecting growth of tissue from the lining of the rectum or anal canal. Many polyps cause no symptoms and are found during investigation for other bowel concerns.",
      "While most polyps are not cancer, certain types carry a higher risk of change over time. Removing or sampling them allows laboratory analysis and guides follow-up.",
      "Dr. Imran Abdullah Khan discusses polyps found in the distal bowel as part of colorectal care at The Surgeon House. He explains what examinations show and whether endoscopic removal, surgical excision or surveillance is appropriate.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Possible symptoms",
    supportingText:
      "Many polyps are silent. When symptoms occur, they may include:",
    items: [
      "Bright red rectal bleeding",
      "Mucus discharge from the anus",
      "A feeling of lumpiness or tissue protrusion",
      "Tenesmus — urgency or feeling of needing to pass stool when none is present",
      "Pain or discomfort if a polyp is large or ulcerated",
      "No symptoms — discovered during colonoscopy or examination",
    ],
    note: "Bleeding or change in bowel habit should be assessed even if a polyp is suspected — other conditions need exclusion.",
  },
  causes: {
    id: "causes",
    eyebrow: "Background",
    heading: "Types and risk context",
    supportingText:
      "Polyps differ in cell type, size and position. Histology after removal guides surveillance intervals.",
    items: [
      {
        title: "Benign mucosal polyps",
        body: "Small growths such as hyperplastic or inflammatory polyps are often low risk but still assessed in context of whole-bowel findings.",
      },
      {
        title: "Adenomatous polyps",
        body: "These have potential to develop abnormal changes over time. Size and microscopic appearance influence follow-up advice.",
      },
      {
        title: "Anal canal polyps and skin tags",
        body: "Growths at the anal margin may be polyps, tags or warts. Examination distinguishes these.",
      },
      {
        title: "Inherited polyposis syndromes",
        body: "Rare genetic conditions cause multiple polyps and need coordinated specialist care beyond a single lesion.",
      },
    ],
    riskNote:
      "Family history of bowel polyps or cancer, and multiple or large polyps, may prompt more intensive surveillance — discussed individually.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Seek assessment for rectal bleeding, unexplained mucus, or a lump at the anus — whether or not you already know a polyp was seen on a scan or test.",
      "If you have been told you have a polyp awaiting removal or pathology results, follow the advice given and ask about surgical opinion when lesions are low in the rectum or anus.",
      "Dr. Imran Abdullah Khan reviews findings, explains pathology implications and outlines removal or monitoring options at The Surgeon House.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How polyps are evaluated",
    supportingText:
      "Visualisation of the polyp and tissue analysis are central. The route depends on location and size.",
    items: [
      {
        title: "History and examination",
        body: "Bleeding pattern, bowel habit, family history, and external or digital examination when the polyp is low.",
      },
      {
        title: "Endoscopy",
        body: "Flexible sigmoidoscopy or colonoscopy allows inspection, biopsy and often snare removal of reachable polyps.",
      },
      {
        title: "Further assessment when needed",
        body: "Large, suspicious or poorly accessible polyps may need imaging or surgical planning before excision. Decisions are individual.",
      },
    ],
    note: "Pathology from a laboratory report guides follow-up. This page does not replace personal medical advice.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Most small rectal polyps are removed endoscopically. Some require surgical excision when endoscopic access is limited.",
    items: [
      {
        title: "Surveillance guided by histology",
        body: "When polyps are removed — endoscopically or surgically — laboratory pathology describes cell type and risk. Follow-up colonoscopy intervals depend on those results, polyp number and family history. Dr. Imran Abdullah Khan explains what your report means for monitoring.",
      },
      {
        title: "When surgical discussion may arise",
        body: "Large rectal or anal polyps, recurrent lesions, or growths that cannot be cleared at standard endoscopy may prompt surgical removal planning after imaging and multidisciplinary input when needed.",
      },
      {
        title: "Transanal excision",
        body: "Removal of a low rectal or anal polyp through the anus under anaesthesia, without abdominal incisions. Suitable for selected lesions within reach of transanal techniques.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "Surgical removal techniques",
    paragraphs: [
      "Transanal endoscopic microsurgery (TEM) uses specialised endoscopic equipment through the anus to excise mid-rectal polyps with clear margins. It is discussed when lesions are above the direct reach of simple transanal excision but still amenable to local removal.",
      "Transanal minimally invasive surgery (TAMIS) is a related platform — often using standard laparoscopic instruments through a single transanal access device — to remove polyps in the lower rectum when anatomy and size are suitable.",
      "Simple transanal excision remains appropriate for accessible anal canal or low rectal polyps. Dr. Imran Abdullah Khan aligns technique with location, size and pathology risk; all removed tissue goes to histology to guide your next steps.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Does finding a polyp mean cancer?",
        answer:
          "Most polyps are benign. Pathology after removal or biopsy determines whether abnormal cells are present and what follow-up is needed.",
      },
      {
        question: "Can all polyps be removed at colonoscopy?",
        answer:
          "Many can, especially smaller rectal and colonic polyps. Large or awkwardly placed lesions may need advanced endoscopy or surgery.",
      },
      {
        question: "How often do I need follow-up colonoscopy?",
        answer:
          "Intervals depend on polyp type, size, number and family history. Your clinician gives written follow-up advice after pathology is reviewed.",
      },
      {
        question: "What is the difference between a polyp and a haemorrhoid?",
        answer:
          "Haemorrhoids are swollen vascular cushions. Polyps are mucosal growths. Examination and endoscopy distinguish them.",
      },
      {
        question: "Should I worry about an anal skin tag?",
        answer:
          "Tags are common and benign. They can be confused with polyps or warts. Assessment clarifies what you have.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Other conditions linked to rectal bleeding and assessment.",
    slugs: [
      "piles-treatment",
      "anal-warts-treatment",
      "colorectal-conditions",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss polyp findings",
    supportingText:
      "For rectal bleeding, known polyps or follow-up questions, contact The Surgeon House to speak with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "polyps-transanal-excision",
      topic: "Transanal polyp excision techniques",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "polyps-tem",
      topic: "Transanal endoscopic microsurgery (TEM/TAMIS)",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "polyps-tamis",
      topic: "TAMIS for rectal polyps",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;