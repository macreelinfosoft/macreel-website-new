export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  clientCategory: string;
  industry: string;
  description: string;
  image: string;
  technologies: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  designation: string;
  company: string;
  industry: string;
  rating: number;
  avatar: string;
  projectScope: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "Engagement & Process" | "Security & IP" | "Support & SLA";
}

export interface IndustryDomain {
  slug: string;
  name: string;
  tagline: string;
  iconName: string;
  image: string;
  description: string;
  fullDescription: string;
  solutions: string[];
  capabilities: string[];
  benefits: string[];
  technologies: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  fullText: string;
  category: string;
  publishedAt: string;
  readTime: string;
  image: string;
  authorName: string;
  authorRole: string;
  tags: string[];
}

// 1. Our Process: Discover → Plan → Design → Develop → Launch (with visual imagery)
export const ourProcessSteps: ProcessStep[] = [
  {
    step: "Phase 01",
    number: "01",
    title: "Discover",
    tagline: "Requirement Analysis & Scope Definition",
    description:
      "Deep technical discovery workshops to understand your business objectives, workflows, user personas, and data architectures.",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
    deliverables: [
      "Software Requirement Specification (SRS)",
      "Technical Architecture Assessment",
      "Mutual Non-Disclosure Agreement (NDA)",
    ],
  },
  {
    step: "Phase 02",
    number: "02",
    title: "Plan",
    tagline: "System Architecture & Sprint Roadmap",
    description:
      "Database schema modeling, REST API contracts, software architecture design, and milestone mapping in 2-week agile sprints.",
    image:
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=600&q=80",
    deliverables: [
      "High & Low Level Architecture Blueprints",
      "Sprint Breakdown & Milestone Schedule",
      "Resource & Dedicated Team Allocation",
    ],
  },
  {
    step: "Phase 03",
    number: "03",
    title: "Design",
    tagline: "Wireframing & Interactive Prototypes",
    description:
      "Modern, accessibility-compliant user interfaces and clickable prototypes in Figma, validating workflows before writing code.",
    image:
      "https://images.unsplash.com/photo-1581291518655-9523c932694b?auto=format&fit=crop&w=600&q=80",
    deliverables: [
      "User Journey & Information Architecture",
      "Interactive High-Fidelity Prototypes",
      "Design System & Component Specs",
    ],
  },
  {
    step: "Phase 04",
    number: "04",
    title: "Develop",
    tagline: "Agile Sprints & Test-Driven Code",
    description:
      "Writing clean, modular, scalable code in test-driven sprints. Clients receive bi-weekly staging builds with complete transparency.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    deliverables: [
      "Bi-Weekly Staging Releases & Demos",
      "Automated Unit & Integration Testing",
      "CI/CD Pipelines & Clean Code Standards",
    ],
  },
  {
    step: "Phase 05",
    number: "05",
    title: "Launch",
    tagline: "Deployment, Handover & SLA Support",
    description:
      "Load testing, security audits, production deployment, complete source code handover, and post-launch SLA monitoring.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    deliverables: [
      "Zero-Downtime Production Deployment",
      "Full Source Code & IP Handover",
      "Post-Launch Warranty & Maintenance SLA",
    ],
  },
];

// 2. Featured Projects (Real-World Enterprise Digital Products)
export const featuredProjects: FeaturedProject[] = [
  {
    id: "enterprise-hrms-payroll",
    title: "Enterprise HRMS & Automated Payroll Hub",
    clientCategory: "Industrial Manufacturing Group",
    industry: "Manufacturing & Enterprise",
    description:
      "A centralized enterprise workforce platform handling biometric attendance, multi-tier leave approval hierarchies, automated statutory compliance, and one-click salary disbursement for 3,500+ distributed workers.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",
    technologies: [".NET Core", "React.js", "SQL Server", "ASP.NET MVC", "REST APIs"],
    metrics: [
      { label: "Payroll Processing Time", value: "-65%" },
      { label: "Active Employees Managed", value: "3,500+" },
      { label: "Attendance Sync Latency", value: "< 2 Sec" },
    ],
    deliverables: [
      "Biometric Machine IoT Gateway Sync",
      "Statutory PF / ESI / TDS Tax Calculations",
      "Employee Self-Service Mobile Portal",
    ],
  },
  {
    id: "b2b-procurement-marketplace",
    title: "B2B Multi-Vendor Procurement Portal",
    clientCategory: "Wholesale Trade Corporation",
    industry: "Supply Chain & E-Commerce",
    description:
      "A scalable wholesale digital marketplace facilitating bulk catalog management, automated purchase orders, tiered volume pricing, invoice credit lines, and multi-warehouse order routing.",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1000&q=80",
    technologies: ["Node.js", "Next.js", "MongoDB", "Redis", "AWS S3", "Razorpay"],
    metrics: [
      { label: "Monthly GMV Handled", value: "₹4.8 Cr" },
      { label: "Catalog Query Speed", value: "120ms" },
      { label: "Platform Uptime SLA", value: "99.98%" },
    ],
    deliverables: [
      "Tiered Dynamic Price Calculator",
      "Multi-Warehouse Inventory Ledger",
      "Automated GST & E-Way Bill Invoicing",
    ],
  },
  {
    id: "logistics-fleet-tracker",
    title: "Smart Logistics & Field Operations App",
    clientCategory: "National Freight Carrier",
    industry: "Logistics & Transportation",
    description:
      "A cross-platform mobile and dispatch management solution with live GPS route optimization, digital proof of delivery (e-POD), driver job allocation, and client consignment tracking.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    technologies: ["React Native", "Node.js", "PostgreSQL", "Google Maps SDK", "WebSockets"],
    metrics: [
      { label: "Daily Active Trips", value: "1,200+" },
      { label: "Fuel & Route Efficiency", value: "+18%" },
      { label: "Paperless Delivery Rate", value: "100%" },
    ],
    deliverables: [
      "Offline-First Driver Mobile Application",
      "Real-Time Telematics & Geofencing Engine",
      "Consignment Status Notification Webhooks",
    ],
  },
];

// 3. Client Testimonials (Authentic Feedback from Verified Business Leaders)
export const clientTestimonials: Testimonial[] = [
  {
    id: "test-1",
    quote:
      "I have been involved in website design and development for our medical conferences. Macreel team members are efficient, supportive, and use best practices for reliable delivery.",
    clientName: "Dr. Rajkapoor",
    designation: "Ex-Principal",
    company: "Safdarjung Hospital, New Delhi",
    industry: "Healthcare & Medical",
    rating: 5,
    avatar: "/assets/reviews/Dr. Rajkapoor.webp",
    projectScope: "Medical Conference Web Portal",
  },
  {
    id: "test-2",
    quote:
      "Macreel crafted software for us. They propel our project forward swiftly and maintain us agile enough to remain competitive. We would endorse them.",
    clientName: "Gaurav Thakral",
    designation: "Director",
    company: "Acumen Computers",
    industry: "IT & Software",
    rating: 5,
    avatar: "/assets/reviews/Gaurav Thakral.webp",
    projectScope: "Custom Business Software",
  },
  {
    id: "test-3",
    quote:
      "Very professional and talented developers. I am impressed by technical expertise and support team. Must go to a company for software development.",
    clientName: "Mr. Jitender",
    designation: "Founder",
    company: "Pehel Detergent, Delhi",
    industry: "Manufacturing & FMCG",
    rating: 5,
    avatar: "/assets/reviews/Jitender.jpg",
    projectScope: "Enterprise Software Development",
  },
  {
    id: "test-4",
    quote:
      "We've been working together with Macreel Infosoft Pvt Ltd for more than 4 years now and it has been a very positive experience for our company.",
    clientName: "Nishank Kumar",
    designation: "Chartered Accountant",
    company: "Nishank Kumar & Associates",
    industry: "Finance & Advisory",
    rating: 5,
    avatar: "/assets/reviews/Nishank Kumar.webp",
    projectScope: "Long-Term IT & Web Solutions",
  },
  {
    id: "test-5",
    quote:
      "The Macreel Infosoft team is excellent in their knowledge and experience to deliver on time and according to requirements. We are very happy in using the mobile app by them.",
    clientName: "Nitin Jain",
    designation: "Managing Director",
    company: "Lets Get Wiser",
    industry: "Mobile Applications",
    rating: 5,
    avatar: "/assets/reviews/Nitin jain.webp",
    projectScope: "Custom Mobile Application",
  },
  {
    id: "test-6",
    quote:
      "Outstanding digital marketing services! Effective strategies increased online visibility, and superb results. A top-notch team that delivers beyond expectations. Highly recommend for impactful digital presence.",
    clientName: "Vilson Masih",
    designation: "General Manager",
    company: "Hotel Atithi Palace, Delhi",
    industry: "Hospitality & Digital Marketing",
    rating: 5,
    avatar: "/assets/reviews/Vilson.webp",
    projectScope: "Digital Marketing & Online Growth",
  },
];

// 4. Common FAQs (Clear, Honest Answers to Enterprise Questions)
export const homeFAQItems: FAQItem[] = [
  {
    category: "Security & IP",
    question: "Who owns the source code and intellectual property (IP) after the project is completed?",
    answer:
      "You retain 100% intellectual property ownership of all custom source code, design assets, and database schemas developed for your project. Upon milestone settlement, complete source code repositories and documentation are handed over to your organization.",
  },
  {
    category: "Security & IP",
    question: "Do you sign a Non-Disclosure Agreement (NDA) before we discuss project requirements?",
    answer:
      "Yes, always. We execute a mutual NDA prior to our initial technical scoping session to ensure that your business concepts, existing source code, and commercial data are legally protected under strict confidentiality.",
  },
  {
    category: "Engagement & Process",
    question: "What engagement models do you offer for software development?",
    answer:
      "We offer two clear engagement structures: (1) Fixed-Price Milestone Contracts with defined deliverables and timelines for projects with clear scopes, and (2) Dedicated In-House Team Augmentation on a monthly basis for ongoing product engineering and agile scaling.",
  },
  {
    category: "Engagement & Process",
    question: "How long does a typical custom software project take from start to launch?",
    answer:
      "Project timelines depend on technical scope: a focused MVP or web portal typically takes 6 to 10 weeks, while comprehensive enterprise software or multi-platform mobile apps typically take 3 to 6 months. Every project includes a sprint schedule with agreed delivery dates.",
  },
  {
    category: "Support & SLA",
    question: "What post-launch support and warranty coverage do you provide?",
    answer:
      "Every production release includes a standard 90-day post-launch warranty covering bug remediation, security patches, and performance tuning. We also offer ongoing Annual Maintenance Contracts (AMC) with guaranteed SLA response times and infrastructure monitoring.",
  },
  {
    category: "Support & SLA",
    question: "Can Macreel modernize or integrate with our existing legacy systems and databases?",
    answer:
      "Yes. Our engineering leads have extensive experience in legacy system modernization, database migration, and building secure REST/GraphQL API wrappers around on-premise systems (.NET, SQL Server, Oracle) to connect them with modern web and mobile applications.",
  },
];

// 5. Industry Domains Served
export const industryDomains: IndustryDomain[] = [
  {
    slug: "enterprise-manufacturing",
    name: "Enterprise & Manufacturing",
    tagline: "Custom ERP, Factory Floor Telemetry & Workforce Automation",
    iconName: "briefcase",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    description: "ERP, smart inventory, automated payroll, and IoT factory floor tracking.",
    fullDescription:
      "We engineer custom enterprise resource planning (ERP), production scheduling, and multi-warehouse inventory systems tailored to discrete and process manufacturers—eliminating manual spreadsheets and unifying plant-to-finance visibility.",
    solutions: ["Workforce HRMS", "Inventory Ledger", "Vendor Supply Portals"],
    capabilities: [
      "Custom Bill of Materials (BOM) & production planning modules",
      "Real-time multi-warehouse stock, batch, and barcode tracking",
      "Automated HRMS, biometric attendance, and statutory payroll",
      "Supplier procurement portals with purchase order & GRN workflows",
    ],
    benefits: [
      "Eliminate stockouts and manual reconciliation delays",
      "Real-time visibility across plants, vendors, and finance",
      "100% tailored to your existing operational SOPs",
    ],
    technologies: [".NET Core", "React.js", "SQL Server", "Node.js"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-Commerce",
    tagline: "High-Conversion B2B/B2C Storefronts & Order Management",
    iconName: "cart",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
    description: "B2B/B2C marketplaces, payment gateway integrations, and order routing.",
    fullDescription:
      "From multi-vendor B2B wholesale portals to omnichannel D2C storefronts and mobile shopping apps, we build fast, scalable commerce platforms integrated with payment gateways, GST invoicing, and automated shipping partners.",
    solutions: ["Multi-Vendor Portals", "Inventory Sync", "Mobile Shopping Apps"],
    capabilities: [
      "Custom B2B dealer portals with tiered pricing & credit limits",
      "Omnichannel inventory sync across web, mobile, and POS",
      "Razorpay, Stripe, and PayU checkout with automated GST billing",
      "Real-time order routing, returns, and courier tracking APIs",
    ],
    benefits: [
      "Faster checkout and higher mobile conversion rates",
      "Zero overselling with centralized stock synchronization",
      "Full ownership of customer data and platform codebase",
    ],
    technologies: ["Next.js", "React Native", "Node.js", "MongoDB"],
  },
  {
    slug: "logistics-transport",
    name: "Logistics & Transport",
    tagline: "Fleet Telematics, Dispatch Consoles & Driver Mobile Apps",
    iconName: "globe",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80",
    description: "Fleet tracking, route optimization, consignment status, and driver mobile apps.",
    fullDescription:
      "We build end-to-end logistics management software connecting dispatch centers, fleet managers, drivers, and consignees—enabling live GPS tracking, digital proof of delivery (ePOD), and automated freight billing.",
    solutions: ["Live GPS Telematics", "Digital Proof of Delivery", "Dispatch Consoles"],
    capabilities: [
      "Centralized trip scheduling, load planning, and dispatch boards",
      "Cross-platform driver mobile apps with offline ePOD capture",
      "Live GPS route tracking and automated milestone notifications",
      "Automated freight invoicing, fuel logs, and fleet maintenance alerts",
    ],
    benefits: [
      "Cut empty-mile costs and dispatch coordination overhead",
      "Instant digital proof of delivery with photo & signature capture",
      "Transparent shipment visibility for B2B clients",
    ],
    technologies: ["React.js", "React Native", "Node.js", "PostgreSQL"],
  },
  {
    slug: "education-institutions",
    name: "Education & Institutions",
    tagline: "Campus ERP, Student Portals & Online Assessment Platforms",
    iconName: "users",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    description: "Campus management, examination automation, fee collection, and student portals.",
    fullDescription:
      "We develop comprehensive campus management systems, learning portals, and online examination platforms for schools, colleges, and coaching institutions—simplifying admissions, fee collection, attendance, and academic reporting.",
    solutions: ["Student Information Systems", "Fee Gateways", "Online Exam Portals"],
    capabilities: [
      "End-to-end admissions, student profiles, and academic records",
      "Online fee payment portals with automated receipts & reminders",
      "Timed online examinations, question banks, and instant results",
      "Parent, faculty, and student mobile apps with live notifications",
    ],
    benefits: [
      "Automate administrative paperwork across departments",
      "Transparent fee tracking and zero manual reconciliation",
      "Seamless communication between faculty, students, and parents",
    ],
    technologies: [".NET Core", "Angular", "React Native", "SQL Server"],
  },
  {
    slug: "healthcare-pharmaceuticals",
    name: "Healthcare & Pharmaceuticals",
    tagline: "Clinic Management, EMR Systems & Pharma Supply Ledgers",
    iconName: "shield",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    description: "Patient records, clinic appointment booking, pharmacy billing, and compliance.",
    fullDescription:
      "We engineer secure, role-based healthcare and pharmaceutical software—including Electronic Medical Records (EMR), appointment scheduling, teleconsultation apps, and batch-expiry pharmacy inventory ledgers.",
    solutions: ["EMR Management", "Teleconsultation Apps", "Pharmacy Supply Ledgers"],
    capabilities: [
      "Structured patient EMR, prescriptions, and lab report history",
      "Multi-doctor clinic appointment booking and queue management",
      "Batch, expiry, and GST-compliant pharmacy billing & stock alerts",
      "Role-based access control and encrypted audit logging",
    ],
    benefits: [
      "Reduce patient wait times and front-desk bottlenecks",
      "Prevent expired stock losses with automated batch alerts",
      "Strict data privacy and role-level access governance",
    ],
    technologies: [".NET Core", "React.js", "Flutter", "PostgreSQL"],
  },
];

// 6. Latest Engineering Blog Posts
export const homeBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "Modernizing Legacy ERP Systems Without Disrupting Operations",
    excerpt:
      "How engineering teams transition monolithic ERP platforms to modular architectures using phased rollouts and clean API layers.",
    fullText:
      "Replacing an entire ERP in a single cutover carries high operational risk. By placing a versioned REST API layer in front of legacy databases and migrating one domain at a time—such as inventory, invoicing, or HR—enterprises can modernize user interfaces and reporting without halting daily business workflows.",
    category: "Enterprise Systems",
    publishedAt: "Nov 12, 2026",
    readTime: "5 min read",
    image: "/assets/phase.jpg",
    authorName: "Manish Kumar",
    authorRole: "Principal Software Architect",
    tags: ["ERP Modernization", ".NET Core", "API Design"],
  },
  {
    id: "blog-2",
    title: "Designing High-Performance Web Portals With Next.js & React",
    excerpt:
      "Practical patterns for building fast, role-aware customer and internal portals using server rendering and strict TypeScript contracts.",
    fullText:
      "Enterprise portals must handle complex forms, role-based permissions, and large data tables without feeling sluggish. Pairing Next.js App Router with strongly typed TypeScript schemas keeps initial page loads fast while isolating interactive dashboards into clean, reusable client components.",
    category: "Web Engineering",
    publishedAt: "Nov 04, 2026",
    readTime: "4 min read",
    image: "/assets/websitedevelopment.png",
    authorName: "Priyanka Sharma",
    authorRole: "Lead Frontend Engineer",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    id: "blog-3",
    title: "Native vs. Cross-Platform Mobile Apps: A Practical Guide",
    excerpt:
      "A clear framework for deciding between React Native and native iOS/Android builds based on hardware needs and long-term maintenance.",
    fullText:
      "For most B2B field-service tools, customer portals, and e-commerce apps, React Native lets one engineering team share business logic across iOS and Android. Dedicated Swift or Kotlin builds remain ideal when low-latency hardware telemetry or intensive background processing is required.",
    category: "Mobile Apps",
    publishedAt: "Oct 22, 2026",
    readTime: "6 min read",
    image: "/assets/app.jpg",
    authorName: "Manish Kumar",
    authorRole: "Principal Software Architect",
    tags: ["React Native", "Android", "iOS"],
  },
];
