import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const analFistulaTreatmentContent = {
  slug: "anal-fistula-treatment",
  directoryTitle: "Anal Fistula",
  title: "Anal Fistula Treatment",
  eyebrow: "Anorectal care",
  summary:
    "An anal fistula is an abnormal tunnel between the anal canal and the skin near the anus, often after an infection. This guide covers symptoms, assessment and surgical planning conversations with Dr. Imran Abdullah Khan.",
  seo: {
    metaTitle: "Anal Fistula Treatment",
    metaDescription:
      "Learn about anal fistula symptoms, how they are assessed, and when surgical care may be discussed at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/anal-fistula.webp",
    alt: "Illustration supporting anal fistula care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is an anal fistula?",
    paragraphs: [
      "An anal fistula is an abnormal connection — a small tunnel — that forms between the inside of the anal canal and the skin around the anus. It often develops after an anal abscess has drained, though not every abscess leads to a fistula.",
      "People may notice intermittent discharge, irritation or recurrent swelling near the anus. The tract’s depth and relationship to the muscles that control the bowel are important when planning treatment.",
      "Dr. Imran Abdullah Khan assesses anal fistulas at The Surgeon House. He discusses what the examination shows and which treatment approaches may be suitable, weighing symptom control with preservation of sphincter function.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "Symptoms can come and go. Some people have mild nuisance discharge; others have recurrent infection.",
    items: [
      "Persistent or intermittent discharge from an opening near the anus",
      "Irritation, itching or soreness around the anus",
      "Recurrent swelling, redness or tenderness (suggesting infection)",
      "Pain that may worsen with sitting or bowel movements",
      "Blood on underwear or when wiping",
      "History of a painful lump (abscess) that burst or was drained",
    ],
    note: "Sudden severe pain with fever or a large painful swelling needs urgent medical attention — it may be a new abscess.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Most anal fistulas follow infection in anal glands. Other conditions occasionally play a role.",
    items: [
      {
        title: "Anal abscess",
        body: "The commonest pathway: infection in a gland near the anus forms an abscess; after drainage, a fistula tract may persist.",
      },
      {
        title: "Crohn’s disease",
        body: "Inflammatory bowel disease can be associated with complex fistulas and may require coordinated surgical and medical care.",
      },
      {
        title: "Previous anorectal surgery",
        body: "Prior operations or trauma in the area can rarely be linked to fistula formation.",
      },
      {
        title: "Infection or tuberculosis (uncommon)",
        body: "Less common infections may contribute in certain settings; assessment clarifies whether wider tests are needed.",
      },
    ],
    riskNote:
      "Fistulas do not usually heal permanently without treatment. Repeated abscesses can worsen discomfort and affect sphincter function over time.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Book a review if you have ongoing discharge, repeated lumps near the anus, or symptoms that return after a previous abscess.",
      "Seek urgent care for severe pain, spreading redness, fever, or inability to sit or pass stool comfortably — these may indicate an abscess needing prompt drainage.",
      "Dr. Imran Abdullah Khan can map the fistula tract as far as examination allows and discuss a personalised surgical plan at The Surgeon House.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How anal fistulas are assessed",
    supportingText:
      "Careful examination guides treatment. Imaging or examination under anaesthesia may be needed for complex tracts.",
    items: [
      {
        title: "Medical history",
        body: "Discharge pattern, abscess history, Crohn’s disease or other bowel conditions, previous surgery and general health.",
      },
      {
        title: "Clinical examination",
        body: "Inspection of external openings, palpation and internal examination to estimate tract direction and depth relative to the sphincter muscles.",
      },
      {
        title: "Further tests when needed",
        body: "MRI, ultrasound or examination under anaesthesia may be advised for complex or recurrent fistulas. The choice depends on findings and is discussed with you.",
      },
    ],
    note: "Investigation plans are individual. This page does not guarantee specific imaging availability.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Effective care usually involves a planned procedure. The technique depends on fistula type, depth and sphincter involvement.",
    items: [
      {
        title: "Conservative measures (limited role)",
        body: "Antibiotics and hygiene may help symptoms during acute infection but rarely close the tract permanently. They may be used while Dr. Imran Abdullah Khan maps the fistula and plans definitive care.",
      },
      {
        title: "Fistulotomy",
        body: "For some superficial fistulas, the tract is opened along its length so it heals from the base outward. When the tract lies away from most of the sphincter muscle, this can be an effective single-stage treatment.",
      },
      {
        title: "Seton placement",
        body: "A thin drain (seton) is passed through the fistula tract to keep it open, control infection and allow inflammation to settle. It may be left while further surgery is planned, especially when the tract runs close to the muscles that control continence.",
      },
      {
        title: "LIFT procedure",
        body: "Ligation of the intersphincteric fistula tract: the internal opening is closed between the sphincter layers while protecting muscle function. It is one option for selected tracts after careful assessment.",
      },
      {
        title: "Advancement flap",
        body: "A flap of rectal or perianal tissue covers the internal opening after the tract is treated. This may suit complex or recurrent fistulas when preserving continence is a priority.",
      },
      {
        title: "Laser fistula procedures",
        body: "In selected tracts, laser energy may be used to treat the fistula pathway while aiming to spare sphincter muscle. Dr. Imran Abdullah Khan performs laser fistula procedures when anatomy and infection status make them appropriate — complex or high tracts may need other staged techniques instead.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "Understanding fistula surgery",
    paragraphs: [
      "Fistulotomy suits straightforward tracts with limited muscle involvement. Dr. Imran Abdullah Khan confirms anatomy first — often including examination under anaesthesia or imaging when needed — before recommending this path.",
      "Setons are not a permanent solution; they bridge active infection or deep tracts to a definitive procedure. You receive guidance on hygiene and follow-up while a seton is in place.",
      "LIFT and advancement flaps target the internal opening while sparing sphincter bulk. Recovery and wound care depend on the technique chosen. Staged care is common in Crohn’s-related or deep fistulas; each step is explained before you proceed.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "Wound discharge and dressings are common in the early weeks. Advice is given on bathing, activity and when to seek help for increasing pain or fever.",
      "Follow-up visits monitor healing and whether further stages are needed. Bowel habit guidance helps reduce strain on healing tissues.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Can an anal fistula heal with medicines alone?",
        answer:
          "Medicines may treat infection but usually do not close the fistula tunnel permanently. Definitive care often involves a surgical plan tailored to the tract.",
      },
      {
        question: "What is a seton?",
        answer:
          "A seton is a thread or drain placed through the fistula tract to keep it open, control infection and protect sphincter muscle while further treatment is planned.",
      },
      {
        question: "Will treatment affect bowel control?",
        answer:
          "Preserving continence is a key consideration. Technique choice depends on how close the fistula is to the sphincter muscles. Risks are discussed before any procedure.",
      },
      {
        question: "Why do fistulas sometimes come back?",
        answer:
          "Recurrence can happen, especially with complex tracts or Crohn’s disease. Follow-up and sometimes further procedures may be needed.",
      },
      {
        question: "Is there a link between abscess and fistula?",
        answer:
          "Many fistulas develop after an anal abscess. Treating abscesses promptly may reduce complications, though a fistula can still form afterward.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Other conditions that may overlap with fistula assessment.",
    slugs: [
      "pilonidal-sinus-treatment",
      "anal-fissure-treatment",
      "inflammatory-bowel-disease",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss anal fistula symptoms",
    supportingText:
      "For discharge, recurrent swelling or post-abscess concerns, contact The Surgeon House to arrange assessment with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "fistula-fistulotomy",
      topic: "Fistulotomy",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "fistula-seton",
      topic: "Seton placement",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "fistula-lift",
      topic: "LIFT procedure",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "fistula-flap",
      topic: "Advancement flap for fistula",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "fistula-laser",
      topic: "Laser fistula procedures",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Aligned with proctology speciality listing; suitability remains individual.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;