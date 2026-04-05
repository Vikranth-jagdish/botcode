export interface Product {
  title: string;
  description: string;
  longDescription?: string[];
  icon: string;
  logoImage?: string;
  slug: string;
  category?: string;
  features?: string[];
}

export const products: Product[] = [
  {
    title: "HealthPilot.ai",
    description:
      "Agentic clinical decision support that augments physicians with real-time, evidence-based recommendations.",
    icon: "🏥",
    logoImage: "/logos/health_pilot_logo.png",
    slug: "healthpilot",
    category: "Healthcare AI",
    longDescription: [
      "HealthPilot.ai is an agentic AI system designed to augment the capabilities of healthcare professionals, enabling them to deliver more accurate diagnoses and effective treatment plans.",
      "Our intelligent agents analyze patient data, medical literature, and clinical guidelines to provide real-time insights and recommendations, helping physicians make better decisions at critical moments.",
      "By automating routine tasks and providing evidence-based suggestions, HealthPilot.ai allows healthcare providers to focus on what matters most: patient care and complex decision-making.",
    ],
    features: [
      "Real-time clinical decision support",
      "Evidence-based recommendations",
      "Integration with EHR systems",
      "Multimodal analysis of patient data",
      "Continuous learning from outcomes",
    ],
  },
  {
    title: "Talks.Doctor",
    description:
      "AI-enhanced knowledge sharing that helps leading physicians turn clinical insight into shareable education.",
    icon: "🎙️",
    logoImage: "/logos/talks_doctor_logo.jpg",
    slug: "talks-doctor",
    category: "Healthcare AI",
    longDescription: [
      "Talks.Doctor is a knowledge-sharing platform that amplifies medical expertise through intelligent content creation, curation, and distribution.",
      "Our system helps leading physicians transform their clinical insights into valuable educational content that can be shared with colleagues, trainees, and patients.",
      "By capturing and disseminating specialized knowledge, Talks.Doctor creates a multiplier effect for medical expertise, extending the reach and impact of top healthcare professionals.",
    ],
    features: [
      "AI-assisted content creation",
      "Specialized medical transcription",
      "Smart content distribution",
      "Audience engagement analytics",
      "Secure collaboration tools",
    ],
  },
  {
    title: "SchoolSkies",
    description:
      "A leading school ERP that digitizes admissions, attendance, fees, academics, and student safety end-to-end.",
    icon: "🏫",
    logoImage: "/logos/school_skies_logo.svg",
    slug: "schoolskies",
    category: "Education",
    longDescription: [
      "SchoolSkies is a leading school ERP (Enterprise Resource Planning) platform tailored for educational institutions, with advanced features for efficient and intelligent school management.",
      "It simplifies everything from admissions and attendance to fee collection and academic reporting, creating a seamless experience for administrators, teachers, students, and parents.",
      "Innovative safety features, including BLE ID cards for student tracking and GPS monitoring for school buses, ensure both educational excellence and student security.",
    ],
    features: [
      "Student and teacher management",
      "Admissions portal and fee management",
      "Attendance, library and academics",
      "Parent and teacher mobile apps",
      "BLE ID student tracking & GPS bus monitoring",
    ],
  },
  {
    title: "QuestionAir",
    description:
      "Adaptive learning powered by spaced repetition — identify weak areas and lock in retention.",
    icon: "❓",
    logoImage: "/logos/questionair_logo.png",
    slug: "questionair",
    category: "Education",
    longDescription: [
      "QuestionAir helps students identify weak areas and answer questions at the right intervals so knowledge is retained for higher exam performance.",
      "The system analyzes student performance patterns, identifies gaps, and creates personalized question sets that reinforce learning at optimal intervals.",
      "QuestionAir runs standalone or integrated with SchoolSkies as a complete education technology solution.",
    ],
    features: [
      "Personalized question sets",
      "Spaced-repetition retention",
      "Weakness identification",
      "Performance analytics",
      "Standalone or SchoolSkies integration",
    ],
  },
  {
    title: "AXONS",
    description:
      "Medical algorithms that decipher disease — democratizing AI at the point of healthcare delivery.",
    icon: "🧠",
    slug: "axons",
    category: "Healthcare AI",
    longDescription: [
      "AXONS is BotCode's research initiative to build medical algorithms that decipher disease, packaging AI so it can be deployed right at the point of care.",
      "It powers predictive, explainable models for triage, risk stratification, and protocol adherence, grounded in peer-reviewed medical knowledge.",
    ],
    features: [
      "Medical algorithms for triage & risk",
      "Explainable, evidence-grounded outputs",
      "Point-of-care deployment",
      "Integrates with HealthPilot.ai",
    ],
  },
];
