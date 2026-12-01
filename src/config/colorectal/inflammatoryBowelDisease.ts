import type { ColorectalTreatmentPageContent } from "./types";
import { colorectalSharedImages, defaultColorectalContactCta } from "./types";

export const inflammatoryBowelDiseaseContent = {
  slug: "inflammatory-bowel-disease",
  directoryTitle: "FAAP / IBD",
  title: "Inflammatory Bowel Disease — Surgical Perspectives",
  eyebrow: "Educational overview",
  summary:
    "Inflammatory bowel disease (IBD) includes Crohn’s disease and ulcerative colitis. This page explains IBD in plain language and when surgical discussion may arise. It does not replace dedicated medical IBD clinics.",
  seo: {
    metaTitle: "IBD Surgical Perspectives",
    metaDescription:
      "Educational overview of Crohn’s disease and ulcerative colitis and when colorectal surgical input may be discussed — not full medical IBD management.",
  },
  heroImage: colorectalSharedImages.gi,
  overview: {
    id: "overview",
    eyebrow: "Important context",
    heading: "Understanding IBD and this guide",
    paragraphs: [
      "Inflammatory bowel disease (IBD) is a group of chronic conditions in which the gastrointestinal tract becomes inflamed. The two main types are Crohn’s disease and ulcerative colitis. Symptoms often include diarrhoea, abdominal pain, weight loss and fatigue.",
      "Long-term medical management — medicines, monitoring and flare planning — is usually led by gastroenterologists and multidisciplinary IBD teams. The Surgeon House does not present this page as a full medical IBD service.",
      "Dr. Imran Abdullah Khan may discuss surgical aspects of IBD when complications arise — for example stricture, fistula, abscess, failure of medical therapy, or cancer surveillance concerns. Those conversations are individual and occur in the context of broader IBD care.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Main types",
    heading: "Crohn’s disease and ulcerative colitis",
    supportingText:
      "Both are IBD, but they affect the bowel differently. Accurate diagnosis guides medical and surgical planning.",
    items: [
      {
        title: "Crohn’s disease",
        body: "Inflammation can occur anywhere from mouth to anus, often in patches, and may involve the full thickness of the bowel wall. Fistulas and strictures are more common.",
      },
      {
        title: "Ulcerative colitis",
        body: "Inflammation is continuous in the colon and rectum, starting at the rectum and extending upward to a variable extent. Surgical removal of the colon can be curative for the colitis itself.",
      },
      {
        title: "Indeterminate colitis",
        body: "Some presentations are classified only after further tests. Ongoing specialist follow-up is important.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "Symptoms flare and settle. They overlap with other bowel conditions — diagnosis is clinical and supported by tests.",
    items: [
      "Diarrhoea, sometimes with blood or mucus",
      "Abdominal pain or cramping",
      "Urgency to open the bowels",
      "Fatigue and weight loss",
      "Anaemia or poor appetite",
      "Perianal pain, discharge or fistulas in Crohn’s disease",
      "Fevers during active flare",
    ],
    note: "Severe abdominal pain, vomiting, inability to pass stool or gas, or heavy bleeding require urgent medical care.",
  },
  causes: {
    id: "causes",
    eyebrow: "Background",
    heading: "What causes IBD?",
    supportingText:
      "The exact cause is unknown. Research points to an interplay of genetics, immune response and environmental factors.",
    items: [
      {
        title: "Immune dysregulation",
        body: "The immune system reacts to the gut lining inappropriately, causing chronic inflammation.",
      },
      {
        title: "Genetic predisposition",
        body: "Family history increases risk, though many affected people have no known family case.",
      },
      {
        title: "Environmental triggers",
        body: "Smoking, certain medicines, diet and gut microbiome changes are studied as contributors — none alone explains every case.",
      },
      {
        title: "Complications prompting surgical review",
        body: "Stricture, perforation risk, fistula, abscess, dysplasia or cancer surveillance needs may bring surgical opinion alongside gastroenterology care.",
      },
    ],
    riskNote:
      "IBD is lifelong for most people. Regular specialist follow-up is essential for medical management and cancer surveillance when advised.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When surgical conversation may be appropriate",
    paragraphs: [
      "Continue your established relationship with your gastroenterologist for medical IBD care. Surgical assessment at The Surgeon House may be relevant when you are referred for complications or when your IBD team suggests a surgical opinion.",
      "Examples include recurrent perianal fistulas, symptomatic stricture, uncontrolled bleeding, toxic megacolon risk, or when elective surgery is being considered because medicines are not sufficient.",
      "Dr. Imran Abdullah Khan reviews surgical aspects in coordination with your existing specialists when referrals are made.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How IBD is diagnosed (overview)",
    supportingText:
      "Diagnosis is led by gastroenterology services. Surgical assessment builds on established IBD diagnosis and imaging.",
    items: [
      {
        title: "Clinical history and examination",
        body: "Symptom pattern, extraintestinal manifestations, family history, and examination including perianal assessment in Crohn’s disease.",
      },
      {
        title: "Endoscopy and biopsies",
        body: "Colonoscopy with tissue sampling confirms inflammation type and distribution.",
      },
      {
        title: "Imaging and blood tests",
        body: "MRI, CT, ultrasound and inflammatory markers support staging and complication assessment. Referrals are individual.",
      },
    ],
    note: "This page does not describe on-site endoscopy or infirmary services unless confirmed for the clinic.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care landscape",
    heading: "Medical care vs surgical discussion",
    supportingText:
      "Most people with IBD are managed medically. Surgery is considered when complications or disease course make it appropriate.",
    items: [
      {
        title: "Medical and dietary management (primary pathway)",
        body: "Anti-inflammatory medicines, immunosuppressants, biologics and nutritional support are prescribed and monitored by gastroenterology-led IBD teams. Dr. Imran Abdullah Khan’s surgical conversations sit alongside — not instead of — that long-term medical care.",
      },
      {
        title: "Biologic therapy coordination before surgery",
        body: "When elective operation is planned, timing of biologic and immunosuppressive medicines matters for infection risk and healing. Surgical planning includes coordination with your prescribing gastroenterologist — medicine changes are never made in isolation on this page.",
      },
      {
        title: "Ileal pouch surgery (restorative proctocolectomy)",
        body: "For ulcerative colitis when the colon and rectum are removed, an internal pouch built from small intestine may allow stool passage through the anus after temporary healing. Suitability depends on diagnosis, anal function and patient choice — discussed when proctocolectomy is being considered.",
      },
      {
        title: "Strictureplasty for Crohn’s disease",
        body: "Narrowed bowel segments in Crohn’s disease are sometimes widened surgically without removing length, preserving intestine when resection would be excessive. Used in selected strictures after imaging and specialty review.",
      },
      {
        title: "Complex perianal Crohn’s fistula care",
        body: "Perianal fistulas in Crohn’s disease need staged treatment with medical control of inflammation — setons, drainage and definitive repair are planned with gastroenterology input to protect continence and reduce recurrence.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "Surgical context",
    heading: "How IBD operations are planned",
    paragraphs: [
      "Elective surgery follows clear goals: treat complication, remove high-risk dysplasia, or restore quality of life when medicines are not enough. Dr. Imran Abdullah Khan reviews records, imaging and current biologic use with your IBD team before dates are set.",
      "Pouch construction and strictureplasty are technique-specific discussions with honest explanation of recovery, stoma possibilities, and long-term follow-up.",
      "Perianal Crohn’s pathways emphasise teamwork — inflammation controlled medically while surgical steps address infection and fistula anatomy.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Does The Surgeon House manage my IBD medicines?",
        answer:
          "Ongoing medical IBD therapy is typically managed by gastroenterology or multidisciplinary IBD clinics. Surgical consultations here focus on operative aspects when referrals are appropriate.",
      },
      {
        question: "Can surgery cure IBD?",
        answer:
          "Proctocolectomy can cure ulcerative colitis in the colon. Crohn’s disease can recur after surgery; operations usually target complications or severe disease segments.",
      },
      {
        question: "When are perianal fistulas in Crohn’s treated surgically?",
        answer:
          "Fistula care is coordinated with medical control of inflammation. Drainage, setons and definitive repair are planned carefully to protect continence.",
      },
      {
        question: "Should I stop medicines before seeing a surgeon?",
        answer:
          "Do not change IBD medicines without advice from your prescribing specialist. Surgeons need to know your current treatment and disease activity.",
      },
      {
        question: "What is a stoma?",
        answer:
          "A stoma is an opening created on the abdominal wall when bowel contents are diverted. It may be temporary or permanent depending on the operation. Counselling is provided when stoma surgery is considered.",
      },
      {
        question: "Is this page a substitute for my IBD team?",
        answer:
          "No. It is an educational overview for patients exploring when surgical input may join their existing IBD care.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Topics that overlap with IBD complications.",
    slugs: [
      "anal-fistula-treatment",
      "colorectal-conditions",
      "fecal-incontinence-treatment",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Surgical IBD enquiries",
    supportingText:
      "If you have been referred for a surgical opinion related to IBD, or your specialist has advised contact, reach The Surgeon House to arrange discussion with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "ibd-restorative-proctocolectomy",
      topic: "Restorative proctocolectomy / ileal pouch",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "ibd-strictureplasty",
      topic: "Strictureplasty for Crohn’s disease",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "ibd-biological-coordination",
      topic: "Perioperative biologic medicine coordination",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "ibd-crohn-fistula-programme",
      topic: "Complex perianal Crohn’s fistula care",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;