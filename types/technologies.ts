export type TechCategory =
  | "frontend"
  | "backend"
  | "mobile"
  | "fullstack"
  | "database";

export interface Technology {
  id: string;
  slug: string;
  name: string;
  category: TechCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  iconName: string;
  proficiencyLevel: "Expert" | "Advanced" | "Enterprise Standard";
  keyFeatures: string[];
  popularUseCases: string[];
  benefits: string[];
  relatedServices: {
    title: string;
    slug: string;
  }[];
}

export const techCategoryLabels: Record<TechCategory, string> = {
  frontend: "Frontend & Web Foundation",
  backend: "Backend & Systems",
  mobile: "Mobile & Hybrid Apps",
  fullstack: "Full-Stack Architectures",
  database: "Databases & Storage",
};
