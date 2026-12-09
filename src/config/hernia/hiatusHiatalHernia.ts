import type { HerniaTreatmentPageContent } from "./types";
import { defaultHerniaContactCta } from "./types";

export const hiatusHiatalHerniaContent = {
  slug: "hiatus-hiatal-hernia",
  directoryTitle: "Hiatus / Hiatal Hernia",
  title: "Hiatus / Hiatal Hernia",
  eyebrow: "Diaphragmatic hernia",
  summary:
    "A hiatus (hiatal) hernia occurs when part of the stomach moves up through the diaphragm into the chest. It is different from external abdominal wall hernias. This page explains the condition and links to existing fundoplication care details.",
  seo: {
    metaTitle: "Hiatus / Hiatal Hernia",
    metaDescription:
      "Learn how hiatal hernias differ from groin or ventral hernias, common symptoms, evaluation, and when anti-reflux surgery may be discussed at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/hiatus-hiatal-hernia.jpeg",
    alt: "Illustration supporting hiatus hernia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is a hiatus (hiatal) hernia?",
    paragraphs: [
      "The hiatus is the opening in the diaphragm where the oesophagus passes into the abdomen. A hiatus — or hiatal — hernia means part of the stomach has slid upward through that opening into the chest.",
      "This is not the same as an inguinal, umbilical or incisional hernia, which are defects in the outer abdominal wall you can often see or feel as a bulge under the skin. Hiatal hernias sit inside the chest–abdomen junction and are usually found on endoscopy or imaging.",
      "Many small sliding hiatal hernias cause few problems. Larger hernias or those linked with troublesome reflux may need medical care or surgery. Related fundoplication and anti-reflux context — including how Nissen and Toupet wraps may be discussed — is covered in the Laparoscopic Acid-Reflux Surgery guide. This page focuses on understanding the hiatal hernia itself and does not replace individual operative counselling.",
    ],
  },
  types: {
    id: "types",
    eyebrow: "Classification",
    heading: "Common patterns of hiatal hernia",
    supportingText:
      "Type influences symptoms and whether surgery enters the conversation.",
    items: [
      {
        title: "Sliding (type I)",
        body: "The gastro-oesophageal junction slides up into the chest. Most common; often linked with reflux symptoms.",
      },
      {
        title: "Para-oesophageal (types II–IV)",
        body: "Part of the stomach (and sometimes other organs) herniates beside the oesophagus. These can cause mechanical symptoms and need closer surgical attention when significant.",
      },
      {
        title: "Relationship to GERD",
        body: "Hiatal hernias often coexist with gastro-oesophageal reflux disease, but not everyone with reflux has a large hernia, and not every small hernia needs an operation.",
      },
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "Depending on type and size, people may experience:",
    items: [
      "Heartburn or regurgitation",
      "Chest discomfort after meals",
      "Difficulty swallowing or a sense of food sticking",
      "Early fullness, belching or bloating",
      "Anaemia in some larger hernias with chronic irritation",
      "Breathlessness or chest pressure in selected large para-oesophageal hernias",
    ],
    note: "Chest pain should never be assumed to be hernia-related until cardiac causes are considered when appropriate.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "The diaphragmatic hiatus can widen with age, pressure and tissue change.",
    items: [
      {
        title: "Age-related tissue change",
        body: "The hiatus may enlarge as supportive tissues loosen over time.",
      },
      {
        title: "Raised abdominal pressure",
        body: "Obesity, pregnancy and chronic straining can contribute.",
      },
      {
        title: "Prior injury or congenital factors",
        body: "Less commonly, developmental variation or trauma plays a role.",
      },
    ],
    riskNote:
      "Finding a small hiatal hernia on a scan does not automatically mean you need surgery.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek medical assessment",
    paragraphs: [
      "See a clinician for persistent reflux despite good medical care, progressive swallowing difficulty, unexplained anaemia, or a diagnosed large or para-oesophageal hernia.",
      "A surgical opinion is useful when symptoms continue, when imaging shows a significant hernia, or when your gastroenterologist recommends repair discussion.",
      "Dr. Imran Abdullah Khan can explain how your hernia relates to symptoms and whether laparoscopic hiatus hernia repair with fundoplication should be explored — with related anti-reflux and fundoplication context in the Acid-Reflux Surgery guide linked below.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How hiatal hernias are evaluated",
    supportingText:
      "Evaluation confirms the hernia type, looks for complications and assesses reflux when relevant.",
    items: [
      {
        title: "Upper GI endoscopy",
        body: "Visualises the oesophagus and stomach and may identify a hernia, oesophagitis or other findings. Arranged through endoscopy facilities.",
      },
      {
        title: "Contrast studies or CT",
        body: "Help define size and type, especially for para-oesophageal hernias.",
      },
      {
        title: "pH testing or manometry when planning anti-reflux surgery",
        body: "May be advised before fundoplication. These motility studies are facility-based.",
      },
    ],
    note: "Not every small sliding hernia found incidentally needs the full pre-operative work-up.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Care ranges from lifestyle and medicines to laparoscopic repair when indicated.",
    items: [
      {
        title: "Lifestyle and medical therapy",
        body: "Meal timing, weight advice where relevant, head-of-bed elevation and acid-suppressing medicines help many people with reflux-predominant symptoms.",
      },
      {
        title: "Surveillance of selected hernias",
        body: "Small, minimally symptomatic sliding hernias may be observed with symptom control.",
      },
      {
        title: "Laparoscopic hiatus hernia repair with fundoplication",
        body: "When surgery is appropriate, the stomach is returned below the diaphragm, the hiatus is narrowed as needed, and a fundoplication wrap may be added. Nissen and Toupet wraps are discussed in the related Laparoscopic Acid-Reflux Surgery guide — linked below — rather than duplicated here. That guide focuses on GERD and fundoplication alongside hiatus hernia repair when needed; it is not a substitute for individual operative planning.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How surgery relates to this page",
    paragraphs: [
      "This page explains the hiatal hernia condition and when repair enters the conversation. It intentionally does not replace related anti-reflux guides or individual consent for laparoscopic hiatus hernia repair and fundoplication.",
      "If an operation is planned, you will receive procedure-specific counselling covering benefits, risks and recovery expectations for your anatomy.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "After anti-reflux or hiatal repair surgery, diet often advances in stages and temporary swallowing awareness can occur. Exact guidance follows the operation performed.",
      "Follow-up reviews symptom change and healing. Contact the clinic for fever, severe pain, persistent vomiting or worsening swallowing difficulty.",
    ],
  },
  risks: {
    id: "risks",
    eyebrow: "Safety",
    heading: "Risks and possible complications",
    supportingText:
      "When surgery is considered, risks are discussed as part of consent on the operative pathway.",
    items: [
      {
        title: "General operative risks",
        body: "Bleeding, infection, anaesthetic problems and clots can occur with any major operation.",
      },
      {
        title: "Swallowing difficulty or gas bloating",
        body: "Some people notice temporary or, less often, longer-term swallowing change or bloating after fundoplication.",
      },
      {
        title: "Recurrent hernia or reflux",
        body: "Hernias and reflux symptoms can return in some patients despite careful repair.",
      },
      {
        title: "Injury to nearby structures",
        body: "Oesophagus, stomach, spleen or other nearby organs are at small risk during repair.",
      },
    ],
    note: "Technique-specific counselling belongs with your operative consent discussion and related anti-reflux surgery materials when that pathway applies.",
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is a hiatal hernia the same as a belly-button hernia?",
        answer:
          "No. Umbilical hernias are abdominal wall defects under the skin. Hiatal hernias involve the diaphragm opening for the oesophagus.",
      },
      {
        question: "Does every hiatal hernia need surgery?",
        answer:
          "No. Many small sliding hernias are managed with lifestyle measures and medicines. Surgery is considered for selected symptomatic or larger hernias.",
      },
      {
        question: "Where can I read about Nissen and Toupet fundoplication?",
        answer:
          "In the Laparoscopic Acid-Reflux Surgery guide under Laparoscopic Surgery, which discusses fundoplication (including Nissen and Toupet) in the context of GERD and hiatus hernia repair. Individual technique choice is confirmed in clinic.",
      },
      {
        question: "Can acid-reflux surgery help if I have a hiatal hernia?",
        answer:
          "Often the hernia repair and fundoplication are planned together when anti-reflux surgery is appropriate. See also the Acid-Reflux Surgery guide under Laparoscopic Surgery.",
      },
      {
        question: "Is robotic hiatal repair offered on this site?",
        answer:
          "No. This section does not advertise robotic surgery.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Continue with the acid-reflux and fundoplication guide, or related hernia topics.",
    slugs: [
      "acid-reflux-surgery",
      "laparoscopic-hernia-surgery",
      "inguinal-hernia",
    ],
  },
  contactCta: {
    ...defaultHerniaContactCta,
    eyebrow: "Appointments",
    heading: "Discuss a hiatal hernia with the clinic",
    supportingText:
      "Contact The Surgeon House to arrange a consultation with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "hiatal-nissen-toupet",
      topic: "Nissen and Toupet fundoplication",
      reason:
        "Already approved on Laparoscopic Hiatus Hernia Surgery speciality; this page links rather than duplicates.",
      status: "approved",
    },
    {
      id: "hiatal-ph-manometry",
      topic: "pH monitoring / manometry",
      reason: "Facility-arranged investigations — distinguished from surgery.",
      status: "approved",
    },
  ],
} as const satisfies HerniaTreatmentPageContent;
