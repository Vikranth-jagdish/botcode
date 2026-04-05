export interface Service {
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export const services: Service[] = [
  {
    title: "Agentic AI Systems",
    description:
      "Production-grade autonomous agents with human-in-the-loop assurance, grounded in your proprietary knowledge.",
    icon: "Bot",
    slug: "agentic-ai",
  },
  {
    title: "Enterprise Custom Development",
    description:
      "Bespoke software engineering across HR, Healthcare, Pharma, Education, and Travel verticals — delivered by a senior team.",
    icon: "Code2",
    slug: "custom-development",
  },
  {
    title: "Healthcare AI Delivery",
    description:
      "Clinical decision support, triage automation, and EHR-integrated workflows built for real clinical environments.",
    icon: "Stethoscope",
    slug: "healthcare-ai",
  },
  {
    title: "Data Engineering & Extraction",
    description:
      "Large-scale, compliant web data operations — a capability we've honed for Fortune 500 clients since 2005.",
    icon: "Database",
    slug: "data-engineering",
  },
  {
    title: "Conversational AI",
    description:
      "Enterprise conversational engines for commerce, support, and vertical-specific compliance and goals.",
    icon: "MessagesSquare",
    slug: "conversational-ai",
  },
  {
    title: "Managed AI Services",
    description:
      "Long-term partnership model — from MoU to production slice to scaled, monitored, continuously improved AI systems.",
    icon: "LifeBuoy",
    slug: "managed-services",
  },
];
