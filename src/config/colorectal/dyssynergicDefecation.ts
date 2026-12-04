import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const dyssynergicDefecationContent = {
  slug: "dyssynergic-defecation",
  directoryTitle: "Dyssynergic Defecation",
  title: "Dyssynergic Defecation",
  eyebrow: "Pelvic floor coordination",
  summary:
    "Dyssynergic defecation is difficulty emptying the bowel because pelvic muscles do not coordinate properly during defecation. Learn how it differs from simple constipation and how assessment may proceed.",
  seo: {
    metaTitle: "Dyssynergic Defecation",
    metaDescription:
      "Understand dyssynergic defecation symptoms, assessment and when specialist colorectal review with Dr. Imran Abdullah Khan may help.",
  },
  heroImage: {
    src: "/images/specialities/dyssynergic-defecation.jpg",
    alt: "Illustration supporting dyssynergic defecation care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is dyssynergic defecation?",
    paragraphs: [
      "Normally, pelvic floor muscles relax while abdominal pressure increases, allowing stool to pass. In dyssynergic defecation, muscles contract or fail to relax when you try to open your bowels, making emptying inefficient or incomplete.",
      "People may strain for long periods, feel blocked, or need repeated visits to the toilet. Symptoms can overlap with chronic constipation, irritable bowel syndrome and structural problems — so careful assessment matters.",
      "Dr. Imran Abdullah Khan reviews bowel emptying difficulties at The Surgeon House. He helps distinguish coordination problems from other causes and discusses conservative therapies and investigations when appropriate.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "Symptoms often focus on difficulty emptying rather than infrequent stools alone:",
    items: [
      "Prolonged straining with little result",
      "Feeling of blockage or obstruction in the rectum",
      "Incomplete emptying after bowel movements",
      "Need to return to the toilet shortly afterward",
      "Manual pressure on the perineum or vagina to assist emptying",
      "Frequent use of laxatives with limited benefit",
      "Bloating or abdominal discomfort",
    ],
    note: "Rectal bleeding, weight loss or severe pain should be assessed promptly for other conditions.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and associated factors",
    supportingText:
      "Pelvic floor coordination can be disrupted by habit, injury, pain or other bowel disorders.",
    items: [
      {
        title: "Learned withholding",
        body: "Years of delaying bowel movements or straining against pain (for example with fissures) may alter muscle coordination.",
      },
      {
        title: "Pelvic floor weakness or injury",
        body: "Childbirth, surgery or pelvic trauma can change how muscles respond during defecation.",
      },
      {
        title: "Chronic pain conditions",
        body: "Anal pain or fear of pain may trigger guarding and paradoxical muscle contraction.",
      },
      {
        title: "Overlapping functional disorders",
        body: "Irritable bowel syndrome and slow-transit constipation may coexist and complicate symptoms.",
      },
      {
        title: "Structural problems",
        body: "Rectocele, prolapse or rectal narrowing can mimic or worsen emptying difficulty — these need separate assessment.",
      },
    ],
    riskNote:
      "Dyssynergic defecation is a functional pattern, not a visible lump or tear. Diagnosis relies on history and specialised testing in some cases.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Seek review if you spend excessive time straining, feel rarely fully emptied, or rely on laxatives without lasting improvement.",
      "Assessment is especially helpful when symptoms persist after sensible diet and lifestyle changes, or when another structural diagnosis has not been found.",
      "Dr. Imran Abdullah Khan can perform an initial clinical assessment and discuss whether specialised pelvic floor testing or therapy referrals are appropriate.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How dyssynergic defecation is evaluated",
    supportingText:
      "Clinical review may suggest the diagnosis; specialised tests can confirm muscle coordination patterns when they will change management.",
    items: [
      {
        title: "Medical history",
        body: "Straining pattern, stool form, urinary symptoms, childbirth history, prior anorectal conditions, medicines and impact on daily life.",
      },
      {
        title: "Examination",
        body: "Anorectal and abdominal examination to check for prolapse, fissure, haemorrhoids or other structural findings.",
      },
      {
        title: "Specialised tests when needed",
        body: "Anorectal manometry, balloon expulsion testing or defecography may be discussed to document pelvic floor coordination. Availability and referrals are confirmed individually.",
      },
    ],
    note: "Not every patient requires physiology testing. The plan depends on symptoms and examination findings.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Muscle retraining and bowel habit optimisation are central. Surgery is not primary treatment unless a separate structural problem is found.",
    items: [
      {
        title: "Conservative and retraining therapies",
        body: "Pelvic floor physiotherapy, breathing techniques, scheduled toileting, and optimising stool consistency with diet and medicines are often first-line approaches. Dr. Imran Abdullah Khan supports these while ruling out structural causes.",
      },
      {
        title: "Anorectal manometry (investigation)",
        body: "Records how pelvic floor and sphincter muscles respond when you try to empty the bowel. It can confirm paradoxical contraction and guide therapy choices. When indicated, manometry may be arranged or referred after assessment — availability is individual.",
      },
      {
        title: "Defecography (investigation)",
        body: "Shows the mechanics of evacuation — useful when prolapse, rectocele or outlet blockage may coexist with muscle discoordination. Referral or imaging is discussed when findings from history and examination warrant it.",
      },
      {
        title: "Biofeedback programmes",
        body: "Structured sessions that use manometry or balloon sensors to teach correct relaxation and pushing. Programmes are delivered by trained therapists; the clinic may help coordinate referral when muscle retraining is the main treatment path.",
      },
      {
        title: "Addressing structural contributors",
        body: "When prolapse, rectocele or other surgical conditions are confirmed, treating those problems may be discussed separately. Surgery is not aimed directly at dyssynergia alone unless a linked structural issue exists.",
      },
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is this the same as constipation?",
        answer:
          "Not always. Some people have normal stool frequency but cannot empty efficiently. Constipation and dyssynergia can overlap and are assessed together.",
      },
      {
        question: "What is biofeedback?",
        answer:
          "Biofeedback uses visual or sensory cues to teach correct muscle relaxation during defecation. It is delivered by trained therapists when appropriate.",
      },
      {
        question: "Do I need surgery?",
        answer:
          "Most management is non-surgical. Surgery may be relevant only if assessment finds a separate structural condition contributing to symptoms.",
      },
      {
        question: "Can stress make it worse?",
        answer:
          "Stress and anxiety can heighten pelvic muscle tension. Relaxation strategies are often part of a broader plan alongside therapy.",
      },
      {
        question: "How long does retraining take?",
        answer:
          "Progress varies. Therapy courses run over weeks to months with practice at home. Your therapist sets individual expectations.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Bowel and pelvic topics often reviewed together.",
    slugs: [
      "constipation-treatment",
      "fecal-incontinence-treatment",
      "rectal-prolapse-treatment",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss difficult bowel emptying",
    supportingText:
      "For ongoing straining or incomplete emptying, contact The Surgeon House to arrange assessment with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "dyssynergy-manometry",
      topic: "Anorectal manometry",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "dyssynergy-biofeedback",
      topic: "Biofeedback programmes",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "dyssynergy-defecography",
      topic: "Defecography imaging",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;