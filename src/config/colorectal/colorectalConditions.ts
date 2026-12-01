import type { ColorectalTreatmentPageContent } from "./types";
import { colorectalSharedImages, defaultColorectalContactCta } from "./types";

export const colorectalConditionsContent = {
  slug: "colorectal-conditions",
  directoryTitle: "Colorectal Surgery",
  title: "Colorectal Surgical Care Overview",
  eyebrow: "The Surgeon House",
  summary:
    "An overview of how colorectal and anorectal conditions are discussed at The Surgeon House — from first symptoms through assessment, conservative care and when surgery may be considered.",
  seo: {
    metaTitle: "Colorectal Surgical Care",
    metaDescription:
      "Overview of colorectal surgical care conversations with Dr. Imran Abdullah Khan — common conditions, assessment and thoughtful treatment planning.",
  },
  heroImage: colorectalSharedImages.lap,
  overview: {
    id: "overview",
    eyebrow: "How we approach care",
    heading: "What colorectal surgical care involves",
    paragraphs: [
      "Colorectal care covers the colon, rectum and anus. Many problems — bleeding, pain, lumps, altered bowel habit or incontinence — share similar symptoms, so careful assessment comes first.",
      "At The Surgeon House, patient-friendly guides explain individual conditions in plain language. Each consultation is tailored: Dr. Imran Abdullah Khan listens to your history, examines when appropriate, and discusses tests or treatments that fit your situation.",
      "Surgery is not the answer for every concern. Conservative measures, lifestyle changes and coordinated medical care are often part of the plan. Surgical options are explained when they may add benefit after assessment.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "When symptoms arise",
    heading: "Reasons people seek review",
    supportingText:
      "These symptoms do not point to one diagnosis alone. They are prompts for clinical assessment:",
    items: [
      "Rectal or anal bleeding",
      "Anal pain during or after bowel movements",
      "Lumps, swelling or discharge near the anus",
      "Ongoing constipation or difficulty emptying",
      "Reduced control of stool or gas",
      "Change in bowel habit that persists",
      "Sensation of prolapse or tissue at the anus",
    ],
    note: "Sudden severe pain, heavy bleeding, fever or weight loss deserve prompt medical attention.",
  },
  causes: {
    id: "causes",
    eyebrow: "Scope of conditions",
    heading: "Conditions commonly discussed",
    supportingText:
      "Dedicated guides on this site explore many of these topics in more detail.",
    items: [
      {
        title: "Anorectal conditions",
        body: "Haemorrhoids (piles), fissures, fistulas, warts and polyps in the rectum or anal canal.",
      },
      {
        title: "Pelvic floor and functional issues",
        body: "Constipation, dyssynergic defecation and fecal incontinence linked to muscle coordination or sphincter injury.",
      },
      {
        title: "Natal cleft disease",
        body: "Pilonidal sinus and related infection in the buttock crease.",
      },
      {
        title: "Prolapse and structural problems",
        body: "Rectal prolapse and related support disorders assessed for conservative or surgical care.",
      },
      {
        title: "Inflammatory bowel disease (surgical perspective)",
        body: "When IBD complications may need surgical input — distinct from long-term medical IBD clinics.",
      },
    ],
    riskNote:
      "Family history, age, prior surgery and medicines all influence assessment. Your personal story guides the plan.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Starting a conversation",
    heading: "When to contact the clinic",
    paragraphs: [
      "Contact the clinic when symptoms affect your comfort, bowel habit or confidence, or when you have been advised to seek surgical opinion.",
      "Bring any prior investigation reports and a list of medicines. Honest discussion of bowel and bladder symptoms helps avoid unnecessary tests.",
      "Dr. Imran Abdullah Khan explains findings in clear terms and outlines realistic next steps — whether that is reassurance, further tests, non-surgical care or discussing an operation.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment pathway",
    heading: "How evaluation usually proceeds",
    supportingText:
      "There is no single pathway for everyone. Common elements include:",
    items: [
      {
        title: "Consultation and history",
        body: "Symptoms, duration, diet, medicines, pregnancy and childbirth history, previous surgery and family history of bowel disease or cancer.",
      },
      {
        title: "Examination",
        body: "Abdominal and, when appropriate, anorectal examination — performed respectfully with explanation at each step.",
      },
      {
        title: "Investigations tailored to need",
        body: "Blood tests, stool studies, endoscopy, imaging or pelvic floor studies may be arranged when they change management. Choices are individual.",
      },
    ],
    note: "This overview does not describe facility-specific equipment or guarantee particular services.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Planning care",
    heading: "How treatment decisions are made",
    supportingText:
      "Plans reflect condition type, symptom severity, general health and your preferences.",
    items: [
      {
        title: "Conservative first when suitable",
        body: "Diet, fluids, bowel-routine advice, topical treatments, physiotherapy and medicines are often effective first steps. Dr. Imran Abdullah Khan uses these widely across anorectal and colorectal consultations.",
      },
      {
        title: "Office and day-case anorectal procedures",
        body: "Many conditions — piles, fissures, warts and selected fistula steps — are managed with clinic-based or short-stay procedures when assessment supports them. Condition-specific guides on this site describe each approach in more detail.",
      },
      {
        title: "Laparoscopic colorectal surgery",
        body: "When disease lies in the colon or rectum and needs resection, keyhole (laparoscopic) techniques may reduce incision size compared with traditional open surgery. The operation removes the affected bowel segment and reconnects healthy bowel where possible.",
      },
      {
        title: "Resection, anastomosis and stoma when needed",
        body: "Colorectal surgery sometimes means removing a diseased section and joining bowel ends (anastomosis). When healing or safety concerns require it, a temporary or permanent stoma — an opening on the abdominal wall — diverts stool while tissues recover or when the rectum cannot be preserved. These plans are individual and explained before any major operation.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "Surgical context",
    heading: "How major colorectal operations are discussed",
    paragraphs: [
      "Laparoscopic surgery uses small abdominal ports and a camera to perform resections, adhesiolysis or staging for selected cancers, inflammatory complications and structural disease. Not every patient is suitable for a keyhole approach; feasibility follows imaging, fitness and operative findings.",
      "Dr. Imran Abdullah Khan explains why resection is recommended, whether bowel can be rejoined in one stage, and what role a stoma might play in your recovery. The emphasis is on clear consent — not on volume claims or guaranteed outcomes.",
      "Links on this site break down individual diagnoses; use this overview as orientation, then explore the guide that matches your symptoms or referral question.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Do I need a referral to see the clinic?",
        answer:
          "Referral requirements depend on your insurance or region. Contact the clinic for current booking information.",
      },
      {
        question: "Will I need a colonoscopy?",
        answer:
          "Not everyone does. Endoscopy is discussed when symptoms or risk factors warrant inspecting the bowel.",
      },
      {
        question: "Are consultations confidential?",
        answer:
          "Yes. Anorectal symptoms are discussed routinely. The aim is a comfortable, respectful environment.",
      },
      {
        question: "Where do condition-specific guides fit in?",
        answer:
          "Each guide on this site expands one topic. Use them for background, then bring questions to your appointment.",
      },
      {
        question: "Is medical IBD management provided here?",
        answer:
          "Long-term medical treatment of inflammatory bowel disease is usually led by gastroenterology services. Surgical aspects of IBD are addressed on the dedicated IBD guide when complications arise.",
      },
    ],
  },
  related: {
    eyebrow: "Condition guides",
    heading: "Explore specific topics",
    supportingText:
      "Start with the condition closest to your symptoms.",
    slugs: [
      "piles-treatment",
      "anal-fissure-treatment",
      "inflammatory-bowel-disease",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Begin a colorectal care conversation",
    supportingText:
      "For general colorectal enquiries or to arrange assessment with Dr. Imran Abdullah Khan, contact The Surgeon House using the details below.",
  },
  approvalFlags: [
    {
      id: "overview-laparoscopic-scope",
      topic: "Laparoscopic colorectal surgery scope",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;