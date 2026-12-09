/**
 * Design Option 5 brand strip + why-choose principles.
 * Communication principles only — not clinical protocols or outcome claims.
 */
export const philosophySectionContent = {
  id: "approach",
  brandStrip: {
    heading: "Beyond Surgery. Towards a Healthier Tomorrow.",
    supportingText:
      "A thoughtful surgical practice focused on clear communication and personalised care planning.",
    image: {
      src: "/images/specialities/laparoscopic-surgery.jpg",
      alt: "Clinical atmosphere image supporting The Surgeon House brand message",
      width: 1600,
      height: 900,
    },
  },
  whyChoose: {
    eyebrow: "Why Choose Us",
    heading: "A modern approach to surgical care",
    supportingText:
      "We explain options in clear language, listen carefully to your concerns, and plan care around your individual assessment — so you can make informed decisions with the clinic.",
    principles: [
      {
        title: "Minimally Invasive Focus",
        description:
          "Care discussions emphasise techniques that support recovery and comfort where clinically appropriate.",
      },
      {
        title: "Personalised Treatment",
        description:
          "Each plan begins with listening carefully and explaining options in clear language.",
      },
      {
        title: "Safe & Thoughtful Care",
        description:
          "Evaluation and communication stay central to every stage of the patient experience.",
      },
      {
        title: "Better Quality of Life",
        description:
          "The aim of care conversations is helping patients return to meaningful daily activity.",
      },
    ],
  },
} as const;
