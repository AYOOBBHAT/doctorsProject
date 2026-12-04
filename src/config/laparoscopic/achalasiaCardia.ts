import type { LaparoscopicTreatmentPageContent } from "./types";
import { defaultLaparoscopicContactCta } from "./types";

export const achalasiaCardiaContent = {
  slug: "achalasia-cardia",
  directoryTitle: "Achalasia-Cardia",
  title: "Achalasia-Cardia",
  eyebrow: "Swallowing disorder care",
  summary:
    "Achalasia is a rare oesophageal motility disorder that makes swallowing difficult. This guide explains the condition, how it is diagnosed and which treatment approaches may be discussed.",
  seo: {
    metaTitle: "Achalasia-Cardia",
    metaDescription:
      "Understand achalasia-cardia, difficulty swallowing, how diagnosis works, and treatment options discussed with Dr. Imran Abdullah Khan at The Surgeon House.",
  },
  heroImage: {
    src: "/images/specialities/achalasia-cardia.jpg",
    alt: "Illustration supporting achalasia-cardia care information",
    width: 1200,
    height: 900,
  },
  overview: {
    id: "overview",
    eyebrow: "Understanding the condition",
    heading: "What is achalasia-cardia?",
    paragraphs: [
      "When you swallow, coordinated muscle waves (peristalsis) move food down the oesophagus. At the bottom, the lower oesophageal sphincter (LES) relaxes to let food into the stomach, then closes to limit reflux.",
      "In achalasia (achalasia-cardia), the LES fails to relax properly and oesophageal peristalsis is impaired. Food and liquid collect in the oesophagus, causing difficulty swallowing, regurgitation of undigested food and, over time, weight loss.",
      "Achalasia is uncommon and can be mistaken for reflux or other swallowing problems. Careful testing distinguishes it so treatment can target the LES. Dr. Imran Abdullah Khan discusses surgical options when they are appropriate; some treatments are endoscopic and arranged through specialist facilities.",
    ],
  },
  symptoms: {
    id: "symptoms",
    eyebrow: "What you may notice",
    heading: "Common symptoms",
    supportingText: "Achalasia often develops gradually. People may notice:",
    items: [
      "Difficulty swallowing solids, and later liquids as well",
      "A sensation of food sticking in the chest",
      "Regurgitation of undigested food — sometimes hours after eating",
      "Chest pain that is not cardiac in origin (heart causes should still be excluded when appropriate)",
      "Weight loss",
      "Night-time cough or chest infections if contents spill into the airway",
    ],
    note: "Progressive swallowing difficulty always needs proper evaluation. Do not assume long-standing “acidity” is the only explanation.",
  },
  causes: {
    id: "causes",
    eyebrow: "Why it happens",
    heading: "Causes and risk factors",
    supportingText:
      "Achalasia results from loss of the nerve cells that coordinate oesophageal muscle and LES relaxation. The exact trigger is often unclear.",
    items: [
      {
        title: "Nerve degeneration in the oesophagus",
        body: "Damage to the myenteric plexus impairs peristalsis and LES opening.",
      },
      {
        title: "Possible immune or infectious links",
        body: "Autoimmune mechanisms and, in some regions, parasitic disease (Chagas) have been associated with similar pictures. Most idiopathic cases have no clear external cause.",
      },
      {
        title: "Age pattern",
        body: "Achalasia can appear in adults across a wide age range. Childhood cases are less common.",
      },
    ],
    riskNote:
      "Achalasia is not typically inherited in a simple pattern. Family history alone rarely explains the condition.",
  },
  whenToConsult: {
    id: "when-to-consult",
    eyebrow: "Seeking advice",
    heading: "When to consult",
    paragraphs: [
      "Arrange assessment for progressive dysphagia (difficulty swallowing), regurgitation of undigested food, or unexplained weight loss — especially if reflux treatments have not helped.",
      "Urgent review is needed if you cannot swallow liquids, become dehydrated, or develop recurrent chest infections related to aspiration.",
      "Dr. Imran Abdullah Khan can review prior tests, explain whether surgical myotomy is among the options, and coordinate with motility or endoscopy specialists when needed.",
    ],
  },
  diagnosis: {
    id: "diagnosis",
    eyebrow: "Assessment",
    heading: "How achalasia is diagnosed",
    supportingText:
      "Symptoms suggest the problem; specialised tests confirm it. Many studies are arranged through motility or endoscopy centres.",
    items: [
      {
        title: "Upper GI endoscopy",
        body: "Looks for retained food, a tight LES, and rules out structural blockage or tumour (pseudoachalasia).",
      },
      {
        title: "Barium swallow",
        body: "Shows how contrast moves through the oesophagus and may demonstrate the classic tapered “bird-beak” appearance.",
      },
      {
        title: "Oesophageal manometry",
        body: "The key confirmatory test. It measures pressure and relaxation of the LES and the pattern of oesophageal contractions. High-resolution manometry also helps classify achalasia subtype, which can influence treatment choice.",
      },
    ],
    note: "Manometry and advanced endoscopy are facility-based investigations — distinct from the surgical procedure itself.",
  },
  treatment: {
    id: "treatment",
    eyebrow: "Care options",
    heading: "Treatment approaches",
    supportingText:
      "Treatment aims to reduce LES pressure so food can pass more easily. No approach “cures” the nerve loss; the goal is durable symptom relief.",
    items: [
      {
        title: "Medicines and botulinum toxin",
        body: "Temporary options for people unfit for definitive therapy. Benefit is usually short-lived compared with mechanical disruption of the LES.",
      },
      {
        title: "Endoscopic therapies",
        body: "Pneumatic dilatation or per-oral endoscopic myotomy (POEM) may be discussed when motility findings support them. Dr. Imran Abdullah Khan performs these endoscopic options when they suit your subtype and overall health — suitability is confirmed after review of your studies, not from a website checklist.",
      },
      {
        title: "Laparoscopic Heller myotomy",
        body: "A surgical division of the tight LES muscle, often combined with a partial fundoplication to limit reflux afterwards. Dr. Imran Abdullah Khan performs this operation when it is the better fit after review of your motility studies and overall health.",
      },
    ],
  },
  procedure: {
    id: "procedure",
    eyebrow: "What to expect",
    heading: "How surgical myotomy is framed",
    paragraphs: [
      "If laparoscopic Heller myotomy is planned, the operation is performed under general anaesthesia through small abdominal incisions. The surgeon carefully divides the muscle fibres of the LES while protecting the oesophageal lining.",
      "A partial wrap may be added to reduce the chance of troublesome reflux after the sphincter is opened. Diet usually advances from liquids to soft foods as swallowing improves.",
      "Choice between endoscopic myotomy, dilatation and surgical myotomy depends on achalasia subtype, prior treatments, age and local expertise — decided after shared discussion, not from a website checklist.",
    ],
  },
  recovery: {
    id: "recovery",
    eyebrow: "Aftercare",
    heading: "Recovery and follow-up",
    paragraphs: [
      "After myotomy, swallowing often improves gradually. Soft diets, small meals and upright posture after eating support early recovery. Written guidance covers warning signs.",
      "Follow-up checks symptom relief and watches for reflux. Contact the clinic for fever, severe chest or abdominal pain, or inability to swallow saliva — these need urgent review.",
    ],
  },
  faqs: {
    id: "faqs",
    eyebrow: "Common questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Is achalasia the same as acid reflux?",
        answer:
          "No. Reflux involves stomach contents rising into the oesophagus. In achalasia, food fails to empty downward because the LES does not open. The two can feel similar; tests tell them apart.",
      },
      {
        question: "Can achalasia be cured with tablets alone?",
        answer:
          "Medicines rarely provide lasting relief. Most people need a procedure that mechanically weakens the LES — endoscopic or surgical.",
      },
      {
        question: "Will I need manometry?",
        answer:
          "Manometry is the standard confirmatory test and helps guide which therapy fits best. It is performed at centres with motility equipment.",
      },
      {
        question: "What is the difference between POEM and Heller myotomy?",
        answer:
          "Both divide LES muscle. POEM is performed endoscopically through the mouth; Heller myotomy is a laparoscopic abdominal operation, often with an anti-reflux wrap. Choice depends on subtype, prior treatment and specialist advice.",
      },
      {
        question: "Can symptoms return after treatment?",
        answer:
          "Some people need further therapy over time. Ongoing follow-up helps catch recurrent dysphagia or reflux early.",
      },
    ],
  },
  related: {
    eyebrow: "Related guides",
    heading: "You may also wish to read",
    supportingText:
      "Reflux and hiatus hernia topics sit close to oesophageal care conversations.",
    slugs: [
      "acid-reflux-surgery",
      "laparoscopic-hiatus-hernia-surgery",
      "gi-cancer-surgery",
    ],
  },
  contactCta: {
    ...defaultLaparoscopicContactCta,
    eyebrow: "Appointments",
    heading: "Discuss swallowing difficulty with the clinic",
    supportingText:
      "For assessment of suspected achalasia or a surgical opinion after motility testing, contact The Surgeon House.",
  },
  approvalFlags: [
    {
      id: "achalasia-heller-myotomy",
      topic: "Laparoscopic Heller myotomy",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "achalasia-poem",
      topic: "POEM (per-oral endoscopic myotomy)",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
    {
      id: "achalasia-dilatation",
      topic: "Pneumatic dilatation",
      reason:
        "Confirmed: Dr. Imran Abdullah Khan personally performs this. Public educational wording retained with existing clinical caveats.",
      status: "approved",
    },
  ],
} as const satisfies LaparoscopicTreatmentPageContent;
