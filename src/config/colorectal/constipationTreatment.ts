import type { ColorectalTreatmentPageContent } from "./types";
import { defaultColorectalContactCta } from "./types";

export const constipationTreatmentContent = {
  slug: "constipation-treatment",
  directoryTitle: "Constipation",
  title: "Constipation Assessment and Care",
  eyebrow: "Bowel habit",
  summary:
    "Constipation means difficult, infrequent or incomplete bowel movements for you. This guide explains common causes, when to seek review, and how Dr. Imran Abdullah Khan may help when specialist assessment is needed.",
  seo: {
    metaTitle: "Constipation Assessment",
    metaDescription:
      "Learn about constipation symptoms, causes and when colorectal assessment may help at The Surgeon House with Dr. Imran Abdullah Khan.",
  },
  heroImage: {
    src: "/images/specialities/constipation.jpg",
    alt: "Illustration supporting constipation care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the problem",
    heading: "What is constipation?",
    paragraphs: [
      "Constipation is a common bowel complaint. What counts as constipation differs between people — fewer stools than usual, hard stools, straining, or a sense of incomplete emptying can all describe it.",
      "Short-lived constipation often relates to diet, travel, medicines or stress. When symptoms persist, worsen, or are accompanied by alarm features, a careful assessment is worthwhile.",
      "Dr. Imran Abdullah Khan discusses bowel habit concerns in the context of colorectal care at The Surgeon House. He helps clarify whether mechanical, functional or lifestyle factors are likely and what next steps make sense.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText:
      "People describe constipation in different ways. Symptoms may include:",
    items: [
      "Fewer bowel movements than is normal for you",
      "Hard or lumpy stools",
      "Straining when opening the bowels",
      "Feeling blocked or unable to empty fully",
      "Needing to use fingers or maneuvers to pass stool",
      "Bloating or abdominal discomfort",
      "Spending a long time on the toilet",
    ],
    note: "New bowel habit change, blood in stool, weight loss, anaemia or severe pain warrant prompt medical review.",
  },
  causes: {
    id: "causes",
    eyebrow: "Contributing factors",
    heading: "Causes and risk factors",
    supportingText:
      "Many factors influence bowel regularity. More than one may be present.",
    items: [
      {
        title: "Diet and fluids",
        body: "Low fibre intake or inadequate hydration can make stools harder and less frequent.",
      },
      {
        title: "Inactivity",
        body: "Reduced physical activity may be associated with slower bowel transit in some people.",
      },
      {
        title: "Medicines",
        body: "Pain relievers, some antidepressants, iron supplements and other drugs can affect bowel habit.",
      },
      {
        title: "Pelvic floor coordination",
        body: "Difficulty relaxing pelvic muscles during defecation — sometimes called dyssynergic defecation — can mimic or worsen constipation.",
      },
      {
        title: "Structural conditions",
        body: "Rectocele, stricture, tumour or severe prolapse may contribute and need specific assessment.",
      },
      {
        title: "Medical illnesses",
        body: "Thyroid disorders, diabetes, neurological conditions and irritable bowel syndrome can alter bowel function.",
      },
    ],
    riskNote:
      "Occasional constipation is common. Persistent symptoms deserve evaluation to exclude treatable causes.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Seek review if constipation lasts several weeks despite sensible diet and lifestyle steps, if you need increasingly strong laxatives, or if symptoms significantly affect daily life.",
      "Arrange prompt assessment for rectal bleeding, unexplained weight loss, persistent abdominal pain, vomiting with constipation, or a family history of bowel cancer — regardless of age.",
      "Dr. Imran Abdullah Khan can examine when appropriate, discuss investigations and coordinate with other specialists if non-surgical causes are suspected.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How constipation is evaluated",
    supportingText:
      "Evaluation often starts with history and examination. Tests are chosen to answer specific questions raised in consultation.",
    items: [
      {
        title: "Detailed history",
        body: "Stool pattern, consistency, straining, diet, fluids, medicines, pelvic symptoms, prior surgery and alarm features.",
      },
      {
        title: "Examination when indicated",
        body: "Abdominal examination and, where relevant, anorectal examination to check tone, rectal contents and signs of prolapse or fissure.",
      },
      {
        title: "Further tests when needed",
        body: "Blood tests, stool studies, colonoscopy, imaging or specialist motility testing may be discussed depending on findings. Not every patient needs every test.",
      },
    ],
    note: "Referral pathways and test availability are individual and confirmed in consultation.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Most people begin with lifestyle and medical measures. Surgery is considered only when a structural cause is identified and conservative care is insufficient.",
    items: [
      {
        title: "Lifestyle and medical bowel regulation",
        body: "Gradual fibre increase, fluids, activity, toilet routine, and appropriate laxatives or prescribed medicines often form the first steps. Treating painful conditions such as fissures can also ease straining. Dr. Imran Abdullah Khan helps you decide whether these measures fit before more specialised testing.",
      },
      {
        title: "Anorectal manometry (investigation)",
        body: "Pressure-sensing tests that show how the rectum and anal sphincters behave during rest and attempted bowel opening. They help distinguish slow transit, dyssynergic patterns and other causes. If indicated after review, manometry may be arranged through referral — it is not implied to be performed on-site at every visit.",
      },
      {
        title: "Defecography (investigation)",
        body: "Specialised imaging — sometimes with contrast — that visualises how stool passes through the rectum during evacuation. It can reveal prolapse, rectocele or outlet obstruction. Availability and referral are discussed when clinical findings warrant this level of assessment.",
      },
      {
        title: "Biofeedback and pelvic floor programmes",
        body: "Therapy-style programmes that teach coordination of abdominal push and pelvic floor relaxation, often guided by manometry or balloon feedback. Dr. Imran Abdullah Khan may discuss coordinating referral to trained therapists when muscle pattern problems are suspected — programmes are individual and arranged after assessment.",
      },
      {
        title: "When surgical care relates to constipation",
        body: "Surgery targets confirmed structural disease — significant prolapse, stricture or similar — not uncomplicated slow bowels alone. Surgical options are discussed only when examination and investigations support a structural diagnosis.",
      },
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "How much fibre should I aim for?",
        answer:
          "Guidelines often suggest a gradual increase toward a higher-fibre diet, with adequate fluids. Sudden large increases can cause bloating. Individual advice may differ.",
      },
      {
        question: "Are laxatives safe long term?",
        answer:
          "Many laxatives can be used under medical guidance. Long-term use without evaluation is less ideal when constipation persists — review helps tailor safe choices.",
      },
      {
        question: "Could constipation be dyssynergic defecation?",
        answer:
          "Yes. Some people strain because pelvic muscles do not coordinate correctly. Assessment can distinguish this from slow-transit constipation.",
      },
      {
        question: "When is colonoscopy discussed?",
        answer:
          "When symptoms are new, persistent, or associated with alarm features, endoscopy may be advised to inspect the colon. The decision is individual.",
      },
      {
        question: "Can constipation cause other anal problems?",
        answer:
          "Chronic straining can contribute to haemorrhoids, fissures and prolapse. Addressing bowel habit may help reduce these risks.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText: "Conditions linked to difficult bowel emptying.",
    slugs: [
      "dyssynergic-defecation",
      "piles-treatment",
      "rectal-prolapse-treatment",
    ],
  },
  contactCta: {
    ...defaultColorectalContactCta,
    eyebrow: "Appointments",
    heading: "Discuss persistent constipation",
    supportingText:
      "For ongoing bowel habit concerns or when red-flag symptoms are present, contact The Surgeon House to arrange assessment with Dr. Imran Abdullah Khan.",
  },
  approvalFlags: [
    {
      id: "constipation-manometry",
      topic: "Anorectal manometry / motility testing",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "constipation-biofeedback",
      topic: "Biofeedback for defecation disorders",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
    {
      id: "constipation-defecography",
      topic: "Defecography imaging",
      reason: "Approved for public patient education by Dr. Imran Abdullah Khan.",
      status: "approved",
    },
  ],
} as const satisfies ColorectalTreatmentPageContent;