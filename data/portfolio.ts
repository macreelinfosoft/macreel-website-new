export type PortfolioCategory =
  | "Education"
  | "Travel & Mobility"
  | "Healthcare"
  | "Corporate & Retail";

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  image: string;
  summary: string;
  deliverables: string[];
  technologies: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "scert-up",
    title: "SCERT Uttar Pradesh Official Portal",
    client: "State Council of Educational Research & Training (UP)",
    category: "Education",
    image: "/assets/scert-up.png",
    summary:
      "Large-scale state education portal engineered for high public traffic, circular publishing, teacher training resources, and department-level content governance.",
    deliverables: [
      "Role-Based Departmental CMS",
      "Document & Circular Archive",
      "Accessibility-Compliant UI",
    ],
    technologies: [".NET Core", "SQL Server", "React.js", "REST APIs"],
  },
  {
    id: "alliance-world-school",
    title: "Alliance World School Web Platform",
    client: "Alliance World School",
    category: "Education",
    image: "/assets/allianceworldschool.jpg",
    summary:
      "Modern institutional web platform featuring online admissions enquiry workflows, academic curriculum showcases, event galleries, and parent communication tools.",
    deliverables: [
      "Admissions Enquiry Portal",
      "Dynamic Notice & Event Board",
      "Responsive Mobile-First UI",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Node.js"],
  },
  {
    id: "delhi-city-school",
    title: "Delhi City School Digital Campus",
    client: "Delhi City School",
    category: "Education",
    image: "/assets/delhicityschool.jpg",
    summary:
      "Comprehensive school web portal streamlining campus announcements, academic calendars, fee information, and student-parent engagement.",
    deliverables: [
      "Campus Information Architecture",
      "Science & Tech Program Showcase",
      "Parent Enquiry & Fee Info Flows",
    ],
    technologies: ["React.js", ".NET", "SQL Server", "HTML5/CSS3"],
  },
  {
    id: "turning-brain",
    title: "Turning Brain Learning & Coaching Portal",
    client: "Turning Brain",
    category: "Education",
    image: "/assets/turningbrain.jpg",
    summary:
      "Digital learning and student enrollment platform designed for course discovery, batch scheduling, and lead management.",
    deliverables: [
      "Course Catalog & Batch Details",
      "Student Registration Workflow",
      "SEO-Optimized Architecture",
    ],
    technologies: ["React.js", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    id: "the-divine-dental-centre",
    title: "The Divine Dental Centre Clinic Portal",
    client: "The Divine Dental Centre",
    category: "Healthcare",
    image: "/assets/thedivinedentalcentre.jpg",
    summary:
      "Patient-friendly dental healthcare platform featuring treatment guides, specialist profiles, and streamlined online appointment scheduling.",
    deliverables: [
      "Online Appointment Booking",
      "Treatment & Procedure Guides",
      "Patient Inquiry Integration",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    id: "delhi-taxi-service",
    title: "Delhi Taxi Service Booking Platform",
    client: "Delhi Taxi Service",
    category: "Travel & Mobility",
    image: "/assets/delhitaxiservice.jpg",
    summary:
      "Fast outstation and local cab booking web application with route fare estimation, fleet selection, and instant booking confirmation workflows.",
    deliverables: [
      "Route & Fare Estimator",
      "Fleet Showcase & Quick Booking",
      "Mobile-Optimized Checkout",
    ],
    technologies: ["React.js", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "taj-mahal-day-tours",
    title: "Taj Mahal Day Tours Travel Portal",
    client: "Taj Mahal Day Tours",
    category: "Travel & Mobility",
    image: "/assets/tajmahaldaytours.png",
    summary:
      "International tourism and itinerary booking platform built for multi-day tour packages, custom quote requests, and high-converting landing pages.",
    deliverables: [
      "Itinerary & Package Builder",
      "Custom Tour Enquiry Engine",
      "High-Speed Global Asset Delivery",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "gran-lighting",
    title: "Gran Lighting Product & Catalog Platform",
    client: "Gran Lighting",
    category: "Corporate & Retail",
    image: "/assets/granlighting.jpg",
    summary:
      "Architectural and commercial lighting product showcase built with structured category filtering, technical spec sheets, and dealer enquiry integration.",
    deliverables: [
      "Filterable Product Catalog",
      "Technical Spec Downloads",
      "B2B Dealer Enquiry Portal",
    ],
    technologies: ["React.js", ".NET Core", "SQL Server", "Tailwind CSS"],
  },
  {
    id: "serva-associates",
    title: "Serva Associates Corporate Portal",
    client: "Serva Associates",
    category: "Corporate & Retail",
    image: "/assets/servaassociates.jpg",
    summary:
      "Professional corporate advisory and services portal built with clean information architecture, practice-area pages, and client consultation workflows.",
    deliverables: [
      "Practice Area Information System",
      "Client Consultation Workflow",
      "Enterprise Security & Performance",
    ],
    technologies: ["ASP.NET", "C#", "HTML5/CSS3", "JavaScript"],
  },
];
