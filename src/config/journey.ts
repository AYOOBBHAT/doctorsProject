/**
 * Patient journey stages aligned to Design Option 5.
 * General informational overview — not a guaranteed clinical pathway.
 */
export const journeySectionContent = {
  id: "journey",
  eyebrow: "Your Care Journey",
  heading: "Understanding Your Surgical Care Journey",
  supportingText:
    "Knowing what to expect can make the process easier to navigate. Here is a general overview of the stages involved in seeking surgical care.",
  draftNote:
    "Draft website copy pending clinical review. This is a general informational overview, not a guaranteed pathway for every patient.",
  cta: {
    label: "Contact the Clinic",
    href: "/#contact",
  },
  stages: [
    {
      number: "01",
      title: "Consultation",
      description:
        "Get in touch with the clinic to share your concerns and enquire about an appointment.",
    },
    {
      number: "02",
      title: "Evaluation",
      description:
        "Discuss your concerns, medical history and relevant clinical information with the surgeon.",
    },
    {
      number: "03",
      title: "Treatment",
      description:
        "Understand the available options and discuss an appropriate plan based on your individual evaluation.",
    },
    {
      number: "04",
      title: "Recovery",
      description:
        "Receive guidance on the next steps and appropriate follow-up based on your care plan.",
    },
  ],
} as const;
