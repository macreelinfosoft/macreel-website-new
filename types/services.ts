export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: "Development" | "Design" | "Cloud" | "Marketing" | "Enterprise";
  iconName: string;
  features: string[];
  technologies: string[];
  benefits: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  badge?: string;
  image?: string;
}

