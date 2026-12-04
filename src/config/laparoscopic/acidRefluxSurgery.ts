import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const acidRefluxSurgeryContent = {
  slug: "acid-reflux-surgery",
  directoryTitle: "Lap Acid-Reflux Surgery",
  title: "Laparoscopic Acid-Reflux Surgery",
  eyebrow: "GERD and fundoplication",
  summary:
    "Persistent acid reflux that does not settle with lifestyle measures and medicines may lead to a discussion about fundoplication — often linked with hiatus hernia repair. This guide explains the relationship clearly.",
  seo: {
    metaTitle: "Laparoscopic Acid-Reflux Surgery",
    metaDescription:
      "Learn how GERD, hiatus hernia and fundoplication relate, and when laparoscopic anti-reflux surgery may be discussed with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/laparoscopic-acid-reflux-surgery.jpg",
    alt: "Illustration supporting laparoscopic acid-reflux surgery information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is acid reflux and GERD?",
    paragraphs: [
      "Acid reflux happens when stomach contents flow back into the oesophagus. Occasional heartburn is common. Gastro-oesophageal reflux disease (GERD) describes reflux that is frequent, troublesome, or linked with oesophageal injury.",
      "A hiatus hernia — when part of the stomach slides up through the diaphragm — often coexists with reflux. Repairing the hernia and reinforcing the valve mechanism are frequently part of the same anti-reflux operation.",
      "Detailed information on laparoscopic hiatus hernia repair, including Nissen and Toupet fundoplication, is available on the dedicated Laparoscopic Hiatus Hernia Surgery page. This guide focuses on when reflux leads to a surgical conversation and how the conditions connect.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "How they connect",
    heading: "GERD, hiatus hernia and fundoplication",
    supportingText:
      "These terms describe related but distinct ideas — understanding them helps make sense of treatment talks.",
    items: [
      {
        title: "GERD (reflux disease)",
        body: "Chronic or bothersome reflux of acid and other stomach contents into the oesophagus, sometimes causing inflammation (oesophagitis) or ongoing symptoms despite medicines.",
      },
      {
        title: "Hiatus hernia",
        body: "Part of the stomach moves into the chest through the diaphragmatic opening. This can weaken the anti-reflux barrier and worsen regurgitation or heartburn.",
      },
      {
        title: "Fundoplication",
        body: "A surgical wrap of the upper stomach around the lower oesophagus to restore a better valve. It is often combined with hiatus hernia repair when a hernia is present.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "People with significant reflux may experience:",
    items: [
      "Heartburn — burning discomfort behind the breastbone",
      "Regurgitation of sour or bitter fluid",
      "Chest discomfort that is not cardiac in origin (always rule out heart causes when unsure)",
      "Difficulty swallowing or a sensation of food sticking",
      "Chronic cough, hoarseness or throat clearing linked to reflux",
      "Disturbed sleep from night-time reflux",
    ],
    note: "New swallowing difficulty, unexplained weight loss, vomiting blood or black stools need prompt medical review.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Reflux develops when the barrier between stomach and oesophagus does not work well enough.",
    items: [
      {
        title: "Weak lower oesophageal sphincter",
        body: "The muscle valve at the bottom of the oesophagus may relax too often or too weakly, allowing contents upward.",
      },
      {
        title: "Hiatus hernia",
        body: "Displacement of the stomach into the chest alters anatomy and can worsen reflux.",
      },
      {
        title: "Lifestyle contributors",
        body: "Large meals, late eating, certain trigger foods, alcohol, smoking and excess body weight can aggravate symptoms.",
      },
      {
        title: "Medicines and other conditions",
        body: "Some medicines relax the sphincter. Pregnancy and delayed stomach emptying can also increase reflux.",
      },
    ],
    riskNote:
      "Lifestyle measures help many people. Persistent symptoms despite good medical care deserve specialist review rather than endless self-treatment.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult a surgeon",
    paragraphs: [
      "Most reflux is managed first with diet changes, weight advice where relevant, and acid-suppressing medicines guided by a physician.",
      "A surgical opinion may be useful if symptoms persist despite optimised medical therapy, if you cannot tolerate long-term medication, if a sizeable hiatus hernia is present, or if complications such as significant oesophagitis are documented.",
      "Dr. Imran Abdullah Khan discusses whether laparoscopic anti-reflux surgery — typically fundoplication with hernia repair when needed — is appropriate. For procedure detail on Nissen and Toupet wraps, see Laparoscopic Hiatus Hernia Surgery.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How reflux is evaluated",
    supportingText:
      "Assessment confirms reflux, looks for complications and checks whether a hiatus hernia is present before any operation is planned.",
    items: [
      {
        title: "Clinical history",
        body: "Pattern of heartburn, regurgitation, response to medicines, and red-flag symptoms.",
      },
      {
        title: "Upper GI endoscopy",
        body: "Inspects the oesophagus and stomach for inflammation, strictures or Barrett’s changes. Arranged through appropriate endoscopy facilities.",
      },
      {
        title: "Specialist tests when needed",
        body: "pH monitoring or manometry may be advised to confirm acid exposure or assess motility before fundoplication. These studies are arranged through suitable centres.",
      },
    ],
    note: "Not every patient needs every test. Choices follow symptoms, prior findings and whether surgery is under consideration.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Care usually steps from lifestyle and medicines toward surgery only when reflux remains troublesome or anatomy warrants repair.",
    items: [
      {
        title: "Lifestyle and medical therapy",
        body: "Meal timing, trigger avoidance, head-of-bed elevation and weight management, plus acid-suppressing or other medicines as prescribed by your clinician.",
      },
      {
        title: "Laparoscopic fundoplication",
        body: "When surgery is appropriate, the upper stomach is wrapped around the lower oesophagus to reinforce the valve. A concurrent hiatus hernia is repaired when present. Techniques such as Nissen and Toupet fundoplication are described on the Laparoscopic Hiatus Hernia Surgery page.",
      },
      {
        title: "Ongoing medical follow-up",
        body: "Some people continue with medical care if surgery is not suitable or not desired. Decisions are individual after shared discussion of benefits and risks.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How anti-reflux surgery fits together",
    paragraphs: [
      "Laparoscopic anti-reflux surgery is performed under general anaesthesia through small abdominal incisions. The surgeon reduces any hiatus hernia, narrows the diaphragmatic opening as needed, and constructs a fundoplication wrap.",
      "The aim is to reduce pathological reflux while preserving the ability to swallow comfortably. Exact wrap type is chosen after assessment — details of Nissen and Toupet approaches live on the dedicated hiatus hernia speciality page.",
      "After surgery, a staged diet and activity plan support healing. Individual recovery varies; written guidance is provided.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Early aftercare often includes soft foods, small meals and avoiding heavy lifting while tissues heal. Temporary swallowing awareness or bloating can occur and is reviewed in follow-up.",
      "Contact the clinic for fever, severe pain, persistent vomiting, or swallowing difficulty that worsens rather than settles. Long-term habits that once triggered reflux still matter after surgery.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is surgery the first step for acid reflux?",
        answer:
          "Usually not. Lifestyle measures and medicines are tried first. Surgery is considered when reflux remains significant despite optimised care, or when a hiatus hernia needs repair.",
      },
      {
        question: "How is this page different from hiatus hernia surgery?",
        answer:
          "This page explains GERD and when anti-reflux surgery enters the conversation. Laparoscopic Hiatus Hernia Surgery covers the hernia repair and fundoplication techniques (including Nissen and Toupet) in more detail.",
      },
      {
        question: "Will I still need medicines after fundoplication?",
        answer:
          "Many people reduce or stop acid-suppressing drugs after successful surgery, but needs vary. Your surgeon and physician guide any medication changes.",
      },
      {
        question: "Can reflux come back after surgery?",
        answer:
          "Some people can have recurrent symptoms. Follow-up, lifestyle measures and, rarely, further assessment may be needed. Outcomes are individual.",
      },
      {
        question: "Do I need endoscopy before surgery?",
        answer:
          "Endoscopy is commonly part of the work-up to assess the oesophagus and stomach. Additional tests may be advised depending on your case.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Continue with hiatus hernia procedure detail or related upper GI topics.",
    slugs: [
      "laparoscopic-hiatus-hernia-surgery",
      "achalasia-cardia",
      "gi-cancer-surgery",
    ],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss persistent reflux with the clinic",
    supportingText:
      "If reflux continues despite medical care, contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "reflux-nissen-toupet",
      topic: "Nissen and Toupet fundoplication",
      reason:
        "Already listed on approved Laparoscopic Hiatus Hernia Surgery speciality. This page links there rather than duplicating technique pages.",
      status: "approved",
    },
    {
      id: "reflux-ph-manometry",
      topic: "pH monitoring and manometry",
      reason:
        "Investigations arranged through other facilities — distinguished from surgery performed by Dr. Imran.",
      status: "approved",
    },
    {
      id: "reflux-barrett-claims",
      topic: "Barrett’s / cancer-prevention outcome claims",
      reason:
        "Pending separate confirmation. No public claims that fundoplication prevents cancer — not approved in Step 5C.",
      status: "needs-doctor-confirmation",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
