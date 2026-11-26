import { Service } from "@/types/services";

export const servicesData: Service[] = [
  {
    id: "software-dev",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortDescription:
      "End-to-end bespoke enterprise software engineering designed to automate complex workflows and scale business productivity.",
    fullDescription:
      "Macreel delivers robust, secure, and tailored custom software systems built to match your unique operational processes. From enterprise ERP & CRM implementations to workflow automation tools, our software engineers transform business challenges into high-performing digital assets.",
    category: "Development",
    iconName: "software",
    badge: "Enterprise Standard",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    features: [
      "Custom Enterprise Resource Planning (ERP)",
      "Customer Relationship Management (CRM) Portals",
      "Automated Business Workflow Platforms",
      "Legacy Software Modernization & Migration",
      "API Development & Systems Integration",
      "Microservices & Distributed Architecture",
    ],
    technologies: [
      ".NET / ASP.NET",
      "Node.js",
      "Python",
      "Java",
      "PostgreSQL",
      "Microsoft SQL Server",
    ],
    benefits: [
      "Tailor-made to exact organizational processes",
      "High data security and regulatory compliance",
      "Seamless integration with third-party software",
      "Long-term scalability and full IP ownership",
    ],
    deliverables: [
      "Software Architecture Blueprint & Specifications",
      "Production-ready Web & Desktop Applications",
      "API Documentation & Integration SDKs",
      "User Manuals, Training & Post-deployment SLA",
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Analysis",
        description: "In-depth discovery workshops, requirement gathering, and technical feasibility analysis.",
      },
      {
        step: "02",
        title: "Architecture & Design",
        description: "Designing scalable database schemas, microservice contracts, and intuitive wireframes.",
      },
      {
        step: "03",
        title: "Agile Engineering",
        description: "Milestone-driven sprint execution with continuous code reviews and test automation.",
      },
      {
        step: "04",
        title: "Deployment & Support",
        description: "Production rollout with zero downtime, employee training, and ongoing 24/7 monitoring.",
      },
    ],
    faqs: [
      {
        question: "How long does a typical custom software project take?",
        answer:
          "Project timelines depend on the scope and complexity. Small to medium business software typically takes 8 to 14 weeks, while larger enterprise platforms take 4 to 8 months with phased deliverables.",
      },
      {
        question: "Who owns the intellectual property (IP) and source code?",
        answer:
          "You retain 100% full intellectual property ownership, source code, and assets upon project completion.",
      },
    ],
  },
  {
    id: "web-dev",
    slug: "web-development",
    title: "Web Design & Full-Stack Development",
    shortDescription:
      "Modern, ultra-fast, and responsive web applications engineered with Next.js, React, Node.js, and cloud backends.",
    fullDescription:
      "We design and build engaging, conversion-optimized websites and web portals. Leveraging modern frontend frameworks and robust backend microservices, Macreel creates interactive digital experiences that look stunning on any screen and load instantaneously.",
    category: "Development",
    iconName: "web",
    badge: "Core Expertise",
    image: "/assets/websitedevelopment.png",
    features: [
      "Modern Single Page & Server-Rendered Applications (SSR)",
      "Corporate Websites & Interactive Portals",
      "Progressive Web Apps (PWAs)",
      "Headless CMS Integration (Strapi, Sanity, Contentful)",
      "Performance Optimization & Core Web Vitals Tuning",
      "Responsive UI/UX for Desktop, Tablet, and Mobile",
    ],
    technologies: [
      "Next.js",
      "React",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
    ],
    benefits: [
      "Lightning-fast load times boosting SEO rankings",
      "Responsive across all screen sizes and operating systems",
      "Intuitive navigation leading to higher user conversion",
      "Secure against common web vulnerabilities (OWASP top 10)",
    ],
    deliverables: [
      "Pixel-perfect responsive web application",
      "Admin dashboard with role-based access control",
      "Search Engine Optimization (SEO) setup",
      "Deployment pipeline on Vercel, AWS, or Azure",
    ],
    process: [
      {
        step: "01",
        title: "Wireframing & UI Prototype",
        description: "Crafting modern Figma design systems and user journey flows.",
      },
      {
        step: "02",
        title: "Frontend & Backend Development",
        description: "Implementing responsive interfaces and linking REST/GraphQL APIs.",
      },
      {
        step: "03",
        title: "Cross-Device QA Testing",
        description: "Multi-browser, responsive screen, and performance audit.",
      },
      {
        step: "04",
        title: "Go-Live & Optimization",
        description: "Domain setup, SSL configuration, CDN acceleration, and analytics integration.",
      },
    ],
    faqs: [
      {
        question: "Will our website be mobile-friendly and SEO-optimized?",
        answer:
          "Yes, all web projects created by Macreel are 100% responsive, mobile-first, and built following Google Core Web Vitals and SEO best practices.",
      },
      {
        question: "Can we manage the content ourselves after launch?",
        answer:
          "Absolutely. We integrate intuitive content management systems (CMS) that allow non-technical team members to easily update copy, media, blogs, and pages.",
      },
    ],
  },
  {
    id: "mobile-dev",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Native and cross-platform Android and iOS applications with fluid performance and exceptional mobile UI/UX.",
    fullDescription:
      "Connect with your mobile audience through native Android, iOS, or cross-platform applications built with Flutter and React Native. From enterprise internal field apps to consumer marketplace solutions, we engineer intuitive mobile apps published smoothly to the Google Play Store and Apple App Store.",
    category: "Development",
    iconName: "mobile",
    badge: "Trending",
    image: "/assets/app.jpg",
    features: [
      "Native Android Application Development (Kotlin / Java)",
      "Native iOS Application Development (Swift)",
      "Cross-Platform Apps with Flutter & React Native",
      "Push Notifications, Geolocation & Biometric Auth",
      "Offline Sync & Local Database Caching",
      "App Store & Google Play Store Publishing & Optimization (ASO)",
    ],
    technologies: [
      "Flutter",
      "React Native",
      "Android (Kotlin)",
      "iOS (Swift)",
      "Firebase",
      "SQLite / Realm",
    ],
    benefits: [
      "Unified codebase saving up to 40% in development costs",
      "Native-level 60fps UI fluidity and responsiveness",
      "Real-time notifications keeping users actively engaged",
      "Hassle-free App Store and Play Store compliance review",
    ],
    deliverables: [
      "Signed APK/AAB for Google Play Store",
      "iOS IPA build for Apple TestFlight & App Store",
      "Integrated backend APIs and push notification service",
      "Comprehensive app maintenance guide",
    ],
    process: [
      {
        step: "01",
        title: "Concept & UX Flow",
        description: "User journey mapping, mobile ergonomics, and interactive prototype.",
      },
      {
        step: "02",
        title: "Mobile App Development",
        description: "Clean architecture coding with state management and native bridge modules.",
      },
      {
        step: "03",
        title: "Device Lab Testing",
        description: "Testing across multiple physical Android and iOS devices, screen resolutions, and OS versions.",
      },
      {
        step: "04",
        title: "Store Submission & Launch",
        description: "Store asset generation, privacy policy compliance, and app store review submission.",
      },
    ],
    faqs: [
      {
        question: "Should we build a native app or cross-platform app?",
        answer:
          "For 90% of business applications, cross-platform frameworks like Flutter or React Native provide identical performance while reducing development costs and maintenance efforts significantly. We guide you toward the optimal path based on your hardware needs.",
      },
    ],
  },
  {
    id: "ecommerce-dev",
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions & Portals",
    shortDescription:
      "Custom high-conversion online stores, multi-vendor marketplaces, and payment gateway integrations.",
    fullDescription:
      "Drive revenue with seamless shopping experiences. Macreel builds B2B and B2C e-commerce platforms featuring custom catalog management, multi-currency payment checkouts, logistics tracking, inventory synchronization, and omnichannel shopping carts.",
    category: "Enterprise",
    iconName: "ecommerce",
    image: "https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=800&q=80",
    features: [
      "Custom B2B & B2C E-Commerce Portals",
      "Multi-vendor Marketplace Architecture",
      "Payment Gateway Integrations (Stripe, Razorpay, PayPal)",
      "Automated Shipping, Logistics & Order Tracking",
      "Inventory Management & Stock Alerts",
      "Promotions, Discount Engines & Customer Loyalty",
    ],
    technologies: [
      "Next.js E-Commerce",
      "Node.js",
      "WooCommerce",
      "Shopify Headless",
      "PostgreSQL",
      "Redis",
    ],
    benefits: [
      "Frictionless checkout reducing cart abandonment",
      "Robust scalability capable of handling flash sales traffic",
      "Real-time synchronization with ERP and warehousing systems",
      "Comprehensive sales reports and customer behavior insights",
    ],
    deliverables: [
      "Live E-Commerce Website & Mobile Storefront",
      "Merchant & Vendor Administration Dashboard",
      "Integrated Payment and Shipping Gateways",
      "Automated Transactional Emails & Invoices",
    ],
    process: [
      {
        step: "01",
        title: "Product Architecture",
        description: "Designing catalog hierarchies, attribute filtering, and checkout flows.",
      },
      {
        step: "02",
        title: "E-Commerce Engineering",
        description: "Building shopping cart mechanics, payment webhooks, and secure checkout.",
      },
      {
        step: "03",
        title: "Security & Load Testing",
        description: "PCI-DSS compliance review, penetration testing, and load simulation.",
      },
      {
        step: "04",
        title: "Launch & Analytics",
        description: "Conversion tracking, Google Analytics 4 e-commerce setup, and launch support.",
      },
    ],
    faqs: [
      {
        question: "Can you integrate our existing warehouse or inventory software?",
        answer:
          "Yes, we build bi-directional APIs that automatically sync inventory, order status, and customer records with your ERP, SAP, or warehouse software.",
      },
    ],
  },
  {
    id: "cloud-devops",
    slug: "cloud-solutions",
    title: "DevOps & Software Deployment",
    shortDescription:
      "Automated CI/CD pipelines, containerized staging environments, server reliability, and seamless production deployments.",
    fullDescription:
      "Support your custom software with reliable engineering workflows and automated deployment pipelines. We implement continuous integration (CI/CD), containerize applications with Docker, and configure server environments to ensure high-performance software uptime.",
    category: "Development",
    iconName: "code",
    badge: "Reliable SDLC",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    features: [
      "Cloud Migration (AWS, Microsoft Azure, Google Cloud)",
      "Automated CI/CD Pipelines (GitHub Actions, GitLab CI)",
      "Docker Containerization & Kubernetes Orchestration",
      "Infrastructure as Code (IaC) with Terraform",
      "Server Monitoring, Log Management & Auto-Scaling",
      "Cloud Disaster Recovery & Automated Backups",
    ],
    technologies: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "Terraform",
    ],
    benefits: [
      "99.99% system availability with automated failover",
      "Faster time-to-market with automated testing & deployments",
      "Optimized infrastructure costs through intelligent auto-scaling",
      "Enterprise security compliance and automated audit logging",
    ],
    deliverables: [
      "Provisioned and hardened Cloud Infrastructure",
      "Automated Deployment Pipeline scripts",
      "Health monitoring and emergency alert dashboards",
      "Disaster recovery runbook and backup protocols",
    ],
    process: [
      {
        step: "01",
        title: "Cloud Assessment",
        description: "Evaluating existing infrastructure, bottlenecks, and cloud cost projection.",
      },
      {
        step: "02",
        title: "IaC & Pipeline Setup",
        description: "Configuring automated builds, Docker images, and cloud environments.",
      },
      {
        step: "03",
        title: "Migration & Testing",
        description: "Zero-downtime data migration, canary deployments, and disaster simulation.",
      },
      {
        step: "04",
        title: "Managed Monitoring",
        description: "24/7 uptime monitoring, intrusion detection, and performance telemetry.",
      },
    ],
    faqs: [
      {
        question: "Can you help migrate our on-premise servers to the cloud?",
        answer:
          "Yes. We specialize in seamless migrations to AWS, Azure, or GCP with zero data loss and minimal operational disruption.",
      },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    shortDescription:
      "Data-driven growth strategies including technical SEO, pay-per-click ads, social media optimization, and lead generation.",
    fullDescription:
      "Amplify your brand's online visibility and attract high-intent customers. Macreel's digital marketing team delivers holistic growth campaigns spanning technical on-page and off-page SEO, Google Ads, LinkedIn & Meta marketing campaigns, and content strategies.",
    category: "Marketing",
    iconName: "marketing",
    image: "/assets/digitalmarketing.jpg",
    features: [
      "Search Engine Optimization (Technical, On-Page & Off-Page SEO)",
      "Pay-Per-Click Advertising (Google Search & Display Ads)",
      "Social Media Optimization & Management (SMO)",
      "Conversion Rate Optimization (CRO)",
      "Content Marketing & Copywriting",
      "App Store Optimization (ASO)",
    ],
    technologies: [
      "Google Analytics 4",
      "Google Search Console",
      "SEMrush / Ahrefs",
      "Meta Ads Manager",
      "Google Tag Manager",
    ],
    benefits: [
      "Sustainable organic traffic growth with high keyword rankings",
      "Lower customer acquisition costs through targeted ad spend",
      "Enhanced brand reputation and social media engagement",
      "Transparent monthly reporting and clear ROI analytics",
    ],
    deliverables: [
      "Comprehensive SEO Audit & Strategy Plan",
      "High-converting Ad Campaigns & Creative Copy",
      "Live Google Looker Studio Performance Dashboard",
      "Monthly Growth & Keyword Ranking Reports",
    ],
    process: [
      {
        step: "01",
        title: "Market & Competitor Audit",
        description: "Keyword gap analysis, competitor audit, and target audience persona mapping.",
      },
      {
        step: "02",
        title: "Strategy Formulation",
        description: "Developing targeted content calendars, ad creatives, and technical SEO fixes.",
      },
      {
        step: "03",
        title: "Campaign Execution",
        description: "Publishing optimized content, launching PPC campaigns, and building authoritative backlinks.",
      },
      {
        step: "04",
        title: "Measurement & Iteration",
        description: "Tracking conversions, optimizing ROAS, and weekly performance adjustments.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to see SEO results?",
        answer:
          "Organic SEO typically begins demonstrating significant keyword movement and traffic gains within 3 to 6 months, while paid PPC campaigns generate qualified leads immediately from week one.",
      },
    ],
  },
  // {
  //   id: "ui-ux",
  //   slug: "ui-ux-design",
  //   title: "UI / UX Design & Prototyping",
  //   shortDescription:
  //     "Human-centered user experience research, design systems, wireframes, and interactive product prototypes.",
  //   fullDescription:
  //     "Great software begins with intuitive design. We design seamless user journeys and accessible interfaces that simplify complex workflows. Our UI/UX designers create design systems in Figma that your developers and users will love.",
  //   category: "Design",
  //   iconName: "design",
  //   badge: "Creative Lab",
  //   image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
  //   features: [
  //     "User Experience (UX) Research & Personas",
  //     "Information Architecture & Wireframing",
  //     "High-Fidelity UI Design in Figma",
  //     "Interactive Clickable Prototypes",
  //     "Comprehensive Design Systems & Component Libraries",
  //     "Usability Testing & Design Audits",
  //   ],
  //   technologies: [
  //     "Figma",
  //     "Adobe XD",
  //     "FigJam",
  //     "Tailwind Design System",
  //     "Zeplin",
  //   ],
  //   benefits: [
  //     "Reduced development rework through validated design prototypes",
  //     "Intuitive layouts resulting in higher adoption rates and lower churn",
  //     "Consistent brand aesthetic across all digital touchpoints",
  //     "Developer-ready Figma specs with tokens and exportable assets",
  //   ],
  //   deliverables: [
  //     "Interactive Figma Prototype",
  //     "Design System with Tokens, Typography, and Components",
  //     "UX Research & User Journey Maps",
  //     "Exportable SVG/WebP Assets for Engineers",
  //   ],
  //   process: [
  //     {
  //       step: "01",
  //       title: "User Research",
  //       description: "Understanding user behavior, pain points, and product goals.",
  //     },
  //     {
  //       step: "02",
  //       title: "Information Architecture",
  //       description: "Defining site maps, screen hierarchies, and low-fidelity wireframes.",
  //     },
  //     {
  //       step: "03",
  //       title: "Visual Design",
  //       description: "Crafting beautiful, accessible color schemes, typography, and UI elements.",
  //     },
  //     {
  //       step: "04",
  //       title: "Design Handoff",
  //       description: "Organizing Figma components and tokens for seamless developer implementation.",
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Can we review and test the designs before coding begins?",
  //       answer:
  //         "Yes, we deliver interactive clickable Figma prototypes so you can click through every flow and experience the exact look and feel before any development starts.",
  //     },
  //   ],
  // },
  // {
  //   id: "enterprise-cms",
  //   slug: "enterprise-solutions",
  //   title: "Enterprise Solutions & Macreel CMS",
  //   shortDescription:
  //     "Specialized enterprise solutions including Macreel CMS, smart HRMS, payroll, attendance, and governance tools.",
  //   fullDescription:
  //     "Macreel has engineered specialized enterprise products and frameworks including Macreel CMS / Employee Hub, smart payroll engines, attendance biometrics, and vertical solutions for healthcare, education, and government governance.",
  //   category: "Enterprise",
  //   iconName: "enterprise",
  //   badge: "Proprietary Product",
  //   image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  //   features: [
  //     "Macreel CMS & Employee Hub Integration",
  //     "Smart Payroll & Automated Tax Compliance",
  //     "Biometric Attendance & Leave Management",
  //     "Role-Based Access Control & Audit Trails",
  //     "Education & Student Information Portals",
  //     "Healthcare Records & Patient Workflow Systems",
  //   ],
  //   technologies: [
  //     "ASP.NET Core",
  //     "Angular",
  //     "Microsoft SQL Server",
  //     "Node.js",
  //     "Docker",
  //   ],
  //   benefits: [
  //     "Eliminate repetitive manual paperwork and payroll errors",
  //     "Centralized employee directory and records management",
  //     "Instant real-time business reports and analytics",
  //     "Customizable to your organization's specific HR and operational policies",
  //   ],
  //   deliverables: [
  //     "Customized Enterprise Software Deployment",
  //     "Database setup with high encryption",
  //     "Staff onboarding training sessions",
  //     "Annual maintenance contract & dedicated support desk",
  //   ],
  //   process: [
  //     {
  //       step: "01",
  //       title: "Policy Alignment",
  //       description: "Mapping your organizational HR, payroll, or governance workflows.",
  //     },
  //     {
  //       step: "02",
  //       title: "Customization & Setup",
  //       description: "Configuring the enterprise engine with custom fields, branding, and approval chains.",
  //     },
  //     {
  //       step: "03",
  //       title: "Pilot Testing",
  //       description: "Running a parallel pilot with actual departmental data to ensure accuracy.",
  //     },
  //     {
  //       step: "04",
  //       title: "Enterprise Rollout",
  //       description: "Full staff rollout, documentation, and continuous technical maintenance.",
  //     },
  //   ],
  //   faqs: [
  //     {
  //       question: "Can Macreel CMS be customized for our company's unique leave and salary rules?",
  //       answer:
  //         "Yes, Macreel CMS is built with highly flexible rule engines that can be customized to match any company's specific shift patterns, leave types, deductions, and organizational structure.",
  //     },
  //   ],
  // },
];

