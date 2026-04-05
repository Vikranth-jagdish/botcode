export interface Milestone {
  year: string;
  title: string;
  description: string;
  tag?: string;
}

export const milestones: Milestone[] = [
  {
    year: "2005",
    title: "BotCode begins as a data-bot company",
    description:
      "Founded by Dr. Jagdish Devarajan out of his orthopedic clinic in Chennai, programmatically acquiring publicly available web data for Fortune 500 clients during the Web 2.0 era.",
    tag: "Origins",
  },
  {
    year: "2007",
    title: "Incorporated as BotCode Web Integration Solutions",
    description:
      "Commercial operations formalized with the Registrar of Companies, Chennai (CIN U72300TN2007PTC062314). Delivered customized enterprise IT solutions to international clients in travel, retail, and social media.",
    tag: "Incorporation",
  },
  {
    year: "2005–2016",
    title: "Services era for Fortune 500 innovators",
    description:
      "Built front-ends and large-scale data operations for the world's most respected innovators across North America, Europe, the Middle East, and Asia.",
    tag: "Enterprise delivery",
  },
  {
    year: "2014",
    title: "BotCode Technologies LLP established",
    description:
      "A second Chennai entity (LLPIN AAC-0875) was incorporated to broaden engineering and product operations.",
    tag: "Expansion",
  },
  {
    year: "2016",
    title: "WeChat Social CRM platform launched",
    description:
      "BotCode built a Social CRM platform on WeChat with partners, enabling marquee customers to engage Chinese audiences at scale.",
    tag: "Conversational commerce",
  },
  {
    year: "2016+",
    title: "SchoolSkies & MASP Skies",
    description:
      "Launched SchoolSkies, a leading school ERP, and the MASP Skies bundle in collaboration with Microsoft — pioneering EdTech in India. Recognized with the Best Innovative Education Product Award.",
    tag: "EdTech",
  },
  {
    year: "2020s",
    title: "AI-native pivot",
    description:
      "BotCode reorganized around agentic AI with human-in-the-loop assurance, focused on healthcare and education, producing HealthPilot.ai, Talks.Doctor, QuestionAir, and the AXONS research initiative.",
    tag: "AI-native",
  },
  {
    year: "Today",
    title: "Enterprise AI, engineered with two decades of craft",
    description:
      "BotCode partners with enterprises to deploy production-grade agentic AI — grounded in 20 years of shipping software that Fortune 500 teams trust.",
    tag: "Now",
  },
];
