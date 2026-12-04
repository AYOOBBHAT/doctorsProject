import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const laparoscopicAppendectomyContent = {
  slug: "laparoscopic-appendectomy",
  directoryTitle: "Lap Appendectomy",
  title: "Laparoscopic Appendectomy",
  eyebrow: "Minimally invasive care",
  summary:
    "Appendicitis is inflammation of the appendix and often needs prompt surgical removal. This guide explains symptoms, assessment and how laparoscopic appendectomy may be discussed with Dr. Imran Abdullah Khan.",
  seo: {
    metaTitle: "Laparoscopic Appendectomy",
    metaDescription:
      "Learn about appendicitis symptoms, when to seek care, and how laparoscopic appendectomy may be planned with Dr. Imran Abdullah Khan at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/laparoscopic-appendectomy.jpg",
    alt: "Illustration supporting laparoscopic appendectomy care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is appendicitis?",
    paragraphs: [
      "The appendix is a small, finger-shaped pouch attached to the start of the large intestine, usually in the lower right abdomen. Appendicitis means this pouch becomes inflamed, often after a blockage allows bacteria to multiply.",
      "Because an inflamed appendix can rupture and spread infection inside the abdomen, appendicitis is treated as urgent. The usual definitive treatment is appendectomy — surgical removal of the appendix.",
      "Where suitable, Dr. Imran Abdullah Khan may perform appendectomy using a laparoscopic (keyhole) approach: small incisions, a camera for visualisation, and specialised instruments. Open surgery remains an option when laparoscopy is not safe or practical.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "Appendicitis often starts with discomfort that changes over hours. Symptoms can include:",
    items: [
      "Abdominal pain that may begin near the navel and later settle in the lower right side",
      "Pain that worsens with movement, coughing or walking",
      "Loss of appetite",
      "Nausea or vomiting",
      "Low-grade fever",
      "Bloating or a feeling of fullness",
      "Changes in bowel habit, such as constipation or diarrhoea",
    ],
    note: "Not every case follows the classic pattern. Severe or rapidly worsening pain, high fever or feeling very unwell needs emergency assessment.",
  },
  causes: {
    id: "causes",
    eyebrow: "Why it happens",
    heading: "Causes and risk factors",
    supportingText:
      "Appendicitis usually follows obstruction and inflammation inside the appendix.",
    items: [
      {
        title: "Blockage of the appendix",
        body: "Hardened stool, swollen lymphoid tissue or other material can obstruct the opening, trapping bacteria and causing swelling.",
      },
      {
        title: "Infection and inflammation",
        body: "Once blocked, the wall of the appendix becomes inflamed and may lose its blood supply if swelling continues.",
      },
      {
        title: "Age and timing",
        body: "Appendicitis can occur at any age. Prompt evaluation matters because rupture risk rises if treatment is delayed.",
      },
    ],
    riskNote:
      "There is no reliable way to prevent appendicitis. Early recognition of symptoms is what reduces the chance of complications.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to seek surgical care",
    paragraphs: [
      "Seek urgent medical assessment for progressive abdominal pain, especially if it localises to the lower right side, or if pain is accompanied by fever, vomiting or inability to keep fluids down.",
      "Do not take strong painkillers or wait at home hoping symptoms will settle without advice — a ruptured appendix can lead to peritonitis, which needs emergency treatment.",
      "Dr. Imran Abdullah Khan can assess whether appendicitis is likely and discuss laparoscopic or open appendectomy when surgery is indicated.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How appendicitis is evaluated",
    supportingText:
      "Diagnosis combines your history, examination and selected tests. Imaging and blood work are arranged as needed — often through hospital or diagnostic facilities.",
    items: [
      {
        title: "History and examination",
        body: "Discussion of pain onset, location, fever, appetite and bowel symptoms, followed by careful abdominal examination.",
      },
      {
        title: "Blood tests",
        body: "May show raised inflammatory markers. Results support clinical judgement rather than replace it.",
      },
      {
        title: "Imaging when helpful",
        body: "Ultrasound or CT scanning may be used to confirm appendicitis or look for alternative causes of pain. Choice depends on age, pregnancy status and availability.",
      },
    ],
    note: "Imaging is arranged through appropriate facilities. The surgeon interprets findings alongside the clinical picture.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Most people with confirmed appendicitis need the appendix removed. The approach depends on inflammation, rupture risk and overall health.",
    items: [
      {
        title: "Laparoscopic appendectomy",
        body: "Through a few small incisions, a laparoscope and instruments are used to free and remove the appendix. This is the approach Dr. Imran Abdullah Khan commonly discusses when anatomy and inflammation allow a safe keyhole view.",
      },
      {
        title: "Open appendectomy",
        body: "A single larger incision may be needed if the appendix has ruptured, visualisation is poor, or other findings make laparoscopy unsafe. Conversion from keyhole to open can occur during the same operation if required.",
      },
      {
        title: "Antibiotics and supportive care",
        body: "Antibiotics and intravenous fluids are often part of hospital care before and after surgery, especially if infection has spread. Antibiotics alone are not a substitute for surgery in most acute cases.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How laparoscopic appendectomy works",
    paragraphs: [
      "The operation is performed under general anaesthesia. Small ports are placed in the abdomen; carbon dioxide gently expands the space so organs can be seen clearly on a monitor.",
      "The appendix is identified, its blood supply secured, and it is detached and removed through one of the ports. The area may be washed if infection or pus is present.",
      "Incisions are closed with sutures or adhesive strips. If the view is inadequate or disease is more advanced than expected, the surgeon may convert to an open incision for safety.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Recovery depends on whether the appendix was intact or ruptured, and on your general health. Written aftercare covers wound care, activity limits and warning signs.",
      "Contact the clinic or seek urgent care if you develop fever, worsening pain, persistent vomiting, wound redness with discharge, or inability to pass stool or gas as advised.",
      "Follow-up timing is individual. Dr. Imran Abdullah Khan reviews progress and answers questions about returning to work, lifting and diet.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Can I live normally without an appendix?",
        answer:
          "Yes. Most people have no long-term digestive problems after appendectomy. The appendix is not essential for everyday health.",
      },
      {
        question: "Is laparoscopic appendectomy always possible?",
        answer:
          "Not always. Severe inflammation, rupture, previous surgery or unclear anatomy may mean an open approach is safer. The decision is made for your specific case.",
      },
      {
        question: "How quickly should I seek help for suspected appendicitis?",
        answer:
          "Promptly. Progressive abdominal pain with fever, vomiting or marked tenderness should be assessed as soon as possible — do not wait days to see if it settles.",
      },
      {
        question: "Will I need imaging before surgery?",
        answer:
          "Often yes, but not always. Clear clinical findings in some settings may proceed to surgery; in others, ultrasound or CT helps confirm the diagnosis or exclude alternatives.",
      },
      {
        question: "What should I tell the surgeon before my appointment?",
        answer:
          "Share when pain started, how it has changed, any fever, pregnancy status, previous abdominal surgery and medicines you take, including blood thinners.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "These guides cover other laparoscopic topics discussed at The Surgeon House.",
    slugs: ["gallbladder-stone-surgery", "gi-cancer-surgery", "hpb-surgery"],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss appendicitis care with the clinic",
    supportingText:
      "For urgent abdominal pain, seek emergency care. For planned discussion of appendectomy and recovery, contact The Surgeon House.",
  },
  approvalFlags: [
    {
      id: "appendectomy-laparoscopic",
      topic: "Laparoscopic appendectomy",
      reason:
        "Listed under approved Laparoscopic Surgery speciality procedures (Laparoscopic Appendicectomy).",
      status: "approved",
    },
    {
      id: "appendectomy-open-conversion",
      topic: "Open appendectomy / conversion",
      reason:
        "Standard safety pathway when laparoscopy is unsuitable; described as option, not a volume claim.",
      status: "approved",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
