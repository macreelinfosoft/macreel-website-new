import { Technology, techCategoryLabels } from "@/types/technologies";

export { techCategoryLabels };

export const technologiesData: Technology[] = [
  // 1. HTML, CSS, JavaScript, jQuery
  {
    id: "html-css-js-jquery",
    slug: "html-css-js-jquery",
    name: "HTML, CSS, JavaScript, jQuery",
    category: "frontend",
    categoryLabel: "Frontend & Web Foundation",
    tagline: "Core web standards and interactive scripting for responsive websites",
    description:
      "The foundational building blocks of the web. Macreel leverages semantic HTML5, modern CSS3 (Flexbox, Grid, Animations), ES6+ JavaScript, and battle-tested jQuery for lightweight, accessible, cross-browser compatible web experiences and rapid DOM interactions.",
    iconName: "globe",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Semantic HTML5 architecture optimized for SEO & screen readers",
      "CSS3 animations, Flexbox, CSS Grid & responsive media queries",
      "Modern ECMAScript (ES6+) asynchronous logic and fetch APIs",
      "jQuery plugins and rapid DOM event manipulation for legacy & modern web portals",
    ],
    popularUseCases: [
      "Corporate & Marketing Websites",
      "Interactive Landing Pages & Email Templates",
      "Cross-Browser Legacy Web Portal Modernization",
      "Lightweight E-Commerce Web Frontends",
    ],
    benefits: [
      "Zero heavyweight library overhead ensuring near-instant page load",
      "100% universal browser compatibility without polyfill bloat",
      "Cost-effective rapid prototyping and simple maintenance",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "UI / UX Design", slug: "ui-ux-design" },
    ],
  },

  // 2. .NET, C#
  {
    id: "dotnet-csharp",
    slug: "dotnet-csharp",
    name: ".NET & C#",
    category: "backend",
    categoryLabel: "Backend & Systems",
    tagline: "Enterprise-grade, high-security backend engineering and database systems",
    description:
      "A core development strength of Macreel Infosoft. We build mission-critical enterprise systems, robust REST APIs, and scalable ERP/CRM applications using Microsoft .NET Core, ASP.NET MVC, and C# with high security and transaction integrity.",
    iconName: "backend",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "ASP.NET Core Web API with asynchronous I/O pipelines",
      "C# strong typing, LINQ data querying, and object-oriented patterns",
      "Entity Framework (EF Core) for high-speed ORM database operations",
      "Enterprise security with Azure Active Directory, JWT, and OAuth2",
    ],
    popularUseCases: [
      "Enterprise ERP & CRM Management Platforms",
      "Macreel CMS Employee Hub & Smart Payroll Engines",
      "Banking, FinTech, & Insurance Transaction Portals",
      "High-Traffic Distributed Microservices",
    ],
    benefits: [
      "Industry-leading processing benchmark and thread concurrency",
      "Native security controls against SQL Injection, XSS, and CSRF",
      "Seamless integration with Microsoft SQL Server and enterprise databases",
    ],
    relatedServices: [
      { title: "Custom Software Development", slug: "custom-software-development" },
      { title: "Enterprise Solutions", slug: "enterprise-solutions" },
    ],
  },

  // 3. React.js
  {
    id: "reactjs",
    slug: "reactjs",
    name: "React.js",
    category: "frontend",
    categoryLabel: "Frontend & Web Foundation",
    tagline: "Component-driven UI library for modern single-page web applications",
    description:
      "React.js powers our dynamic, interactive web interfaces. With virtual DOM diffing, reusable UI components, and state management via Redux Toolkit and Zustand, our React applications deliver smooth 60fps user experiences.",
    iconName: "layers",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Virtual DOM for minimal rendering recalculation",
      "Component-based architecture maximizing reusability",
      "State management with Redux, Zustand, and React Context",
      "Integration with Next.js for server-side rendering (SSR) and SEO",
    ],
    popularUseCases: [
      "SaaS Web Application Dashboards",
      "Interactive Customer Relationship Portals",
      "Real-time Data Visualization and Analytics Consoles",
      "Dynamic B2B & B2C E-Commerce Frontends",
    ],
    benefits: [
      "Rapid feature development with modular component libraries",
      "Fast, fluid user interactions without full-page reloads",
      "Seamless cross-sharing of logic with React Native mobile apps",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "Custom Software Development", slug: "custom-software-development" },
    ],
  },

  // 4. React Native
  {
    id: "react-native",
    slug: "react-native",
    name: "React Native",
    category: "mobile",
    categoryLabel: "Mobile & Hybrid Apps",
    tagline: "Cross-platform iOS and Android apps powered by React",
    description:
      "React Native enables Macreel to engineer mobile applications that run smoothly on both Android and iOS devices from a shared TypeScript/JavaScript codebase, compiling directly to genuine native platform components.",
    iconName: "mobile",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Single shared codebase for iOS and Android deployments",
      "Native bridge access for camera, geolocation, biometrics, and push notifications",
      "Fast Refresh workflow for rapid UI testing and iteration",
      "Integration with native Swift / Kotlin modules when custom hardware is required",
    ],
    popularUseCases: [
      "On-demand Delivery and Booking Mobile Apps",
      "Enterprise Field Workforce Management Tools",
      "Social Networking, Community & Media Applications",
      "FinTech, Mobile Wallets & Loyalty Programs",
    ],
    benefits: [
      "Up to 40% reduction in mobile development timelines and engineering costs",
      "True native UI look, feel, and performance",
      "Single development team maintaining both iOS and Android releases",
    ],
    relatedServices: [
      { title: "Mobile App Development", slug: "mobile-app-development" },
      { title: "UI / UX Design", slug: "ui-ux-design" },
    ],
  },

  // 5. Angular
  {
    id: "angular",
    slug: "angular",
    name: "Angular",
    category: "frontend",
    categoryLabel: "Frontend & Web Foundation",
    tagline: "Enterprise TypeScript frontend framework for scalable business systems",
    description:
      "Angular provides an opinionated, batteries-included framework equipped with dependency injection, two-way data binding, and reactive forms. Ideal for complex corporate portals and large-scale data workflows.",
    iconName: "layers",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Two-way data binding and RxJS reactive event streams",
      "Built-in Dependency Injection and modular architecture",
      "Strict TypeScript enforcement minimizing runtime bugs",
      "Comprehensive built-in routing, HTTP client, and form validators",
    ],
    popularUseCases: [
      "Enterprise Resource Planning (ERP) Web Portals",
      "Healthcare Records & Patient Management Systems",
      "Banking & Financial Portals with Complex Data Validation",
      "Corporate Internal Tools & Multi-Level Administrative Consoles",
    ],
    benefits: [
      "Strict architectural conventions standardizing large team development",
      "Built-in testing utilities for Jasmine and Karma",
      "High enterprise maintainability and long-term support (LTS)",
    ],
    relatedServices: [
      { title: "Custom Software Development", slug: "custom-software-development" },
      { title: "Enterprise Solutions", slug: "enterprise-solutions" },
    ],
  },

  // 6. Ionic
  {
    id: "ionic",
    slug: "ionic",
    name: "Ionic Framework",
    category: "mobile",
    categoryLabel: "Mobile & Hybrid Apps",
    tagline: "Hybrid cross-platform mobile apps using web technologies and Capacitor",
    description:
      "Ionic allows our developers to build high-quality mobile and progressive web apps using standard web technologies (HTML, CSS, JavaScript, Angular, React). Powered by Capacitor, Ionic apps run seamlessly on Android, iOS, and the open web.",
    iconName: "mobile",
    proficiencyLevel: "Advanced",
    keyFeatures: [
      "Capacitor runtime for universal access to native iOS & Android APIs",
      "Rich library of mobile-optimized UI components and gestures",
      "Write once, run anywhere on iOS, Android, Electron, and Progressive Web Apps",
      "Seamless integration with Angular or React ecosystems",
    ],
    popularUseCases: [
      "Budget-Conscious Cross-Platform Mobile Deployments",
      "Progressive Web Apps (PWAs) with App Store & Play Store Presence",
      "Internal Business Reporting & Survey Mobile Applications",
      "Event and Conference Companion Apps",
    ],
    benefits: [
      "Extremely rapid time-to-market using familiar web development skills",
      "Uniform user interface matching iOS and Android platform design guidelines",
      "Low total cost of ownership and simultaneous multi-platform updates",
    ],
    relatedServices: [
      { title: "Mobile App Development", slug: "mobile-app-development" },
      { title: "Web Design & Development", slug: "web-development" },
    ],
  },

  // 7. Android and iOS Development
  {
    id: "android-ios",
    slug: "android-ios-development",
    name: "Android and iOS Development",
    category: "mobile",
    categoryLabel: "Mobile & Hybrid Apps",
    tagline: "Full-cycle native and hybrid mobile engineering for smart devices",
    description:
      "Macreel offers comprehensive mobile application development covering native Android (Kotlin/Java) and native iOS (Swift/Objective-C), alongside leading cross-platform frameworks. We manage the full lifecycle from UI/UX to App Store and Google Play Store deployment.",
    iconName: "mobile",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Native Android development using Kotlin, Android Jetpack, and Coroutines",
      "Native iOS development using Swift, SwiftUI, and Xcode tools",
      "In-app purchases, Apple Pay, Google Pay, and biometric authentication",
      "Background location services, push notifications, and offline SQLite databases",
    ],
    popularUseCases: [
      "Hardware-Intensive IoT & Bluetooth Controller Apps",
      "Consumer Apps Requiring App Store Feature Optimization",
      "Enterprise Security Field Apps with Biometrics",
      "High-Performance Multimedia & Audio/Video Streaming Apps",
    ],
    benefits: [
      "Uncompromising 60-120fps hardware-accelerated graphic performance",
      "Direct day-one access to new iOS and Android OS features",
      "Full compliance with Google Play and Apple App Store review policies",
    ],
    relatedServices: [
      { title: "Mobile App Development", slug: "mobile-app-development" },
      { title: "UI / UX Design", slug: "ui-ux-design" },
    ],
  },

  // 8. Node.js
  {
    id: "nodejs",
    slug: "nodejs",
    name: "Node.js",
    category: "backend",
    categoryLabel: "Backend & Systems",
    tagline: "Event-driven, asynchronous JavaScript runtime for high-throughput APIs",
    description:
      "Node.js powers our scalable, real-time backend microservices and RESTful/GraphQL APIs. Its non-blocking I/O event loop allows Macreel applications to handle tens of thousands of concurrent connections with minimal memory overhead.",
    iconName: "server",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Single-threaded, non-blocking asynchronous event loop architecture",
      "Express.js, NestJS, and Fastify web frameworks",
      "Vast npm ecosystem for rapid module integration",
      "WebSocket and Socket.io integration for instant real-time data push",
    ],
    popularUseCases: [
      "Real-Time Chat & Notification Microservices",
      "RESTful API Backends for Mobile & Web Applications",
      "High-Traffic E-Commerce Cart & Checkout Services",
      "IoT Telemetry Data Ingestion and Streaming",
    ],
    benefits: [
      "Unified JavaScript/TypeScript stack from frontend to backend",
      "Extremely low CPU and RAM footprint in Docker containers",
      "Rapid prototyping velocity and fast deployment cycles",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "Custom Software Development", slug: "custom-software-development" },
    ],
  },

  // 9. MongoDB
  {
    id: "mongodb",
    slug: "mongodb",
    name: "MongoDB",
    category: "database",
    categoryLabel: "Databases & Storage",
    tagline: "Flexible NoSQL document database for modern, scalable applications",
    description:
      "MongoDB stores data in flexible, JSON-like BSON documents. Macreel leverages MongoDB for high-velocity applications where data schemas evolve quickly, requiring horizontal sharding and fast multi-document transactions.",
    iconName: "database",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "Dynamic schema flexibility supporting polymorphic data structures",
      "Powerful aggregation pipeline for real-time analytics and transformations",
      "Horizontal scale-out with automated replica sets and sharding",
      "Native integration with Node.js via Mongoose ODM and MongoDB databases",
    ],
    popularUseCases: [
      "Content Management Systems (CMS) and Dynamic Catalogs",
      "User Profiles, Social Feeds & Activity Event Logs",
      "E-Commerce Product Information Management (PIM)",
      "Real-time Analytics Repositories and Audit Trails",
    ],
    benefits: [
      "Accelerated development sprints with zero migration bottlenecks",
      "Natural object mapping for JavaScript and JSON-based applications",
      "Built-in geo-indexing, text search, and vector search capabilities",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "Custom Software Development", slug: "custom-software-development" },
    ],
  },

  // 10. MySQL
  {
    id: "mysql",
    slug: "mysql",
    name: "MySQL",
    category: "database",
    categoryLabel: "Databases & Storage",
    tagline: "Reliable, high-performance relational SQL database for web & enterprise apps",
    description:
      "MySQL is one of the world's most widely deployed open-source relational database management systems. Macreel utilizes MySQL for structured transactional workloads, normalized schemas, and fast read/write performance across web portals and business applications.",
    iconName: "database",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "ACID-compliant InnoDB storage engine for reliable transactions",
      "Indexed query optimization and stored procedures for fast reporting",
      "Master-replica replication and automated point-in-time backups",
      "Seamless compatibility with Node.js, .NET, PHP, and Python backends",
    ],
    popularUseCases: [
      "E-Commerce Orders, Inventory & Billing Systems",
      "Custom CRM, CMS & Educational Portals",
      "Multi-User SaaS Applications with Relational Data",
      "Enterprise Reporting & Operational Dashboards",
    ],
    benefits: [
      "Proven stability and predictable performance under heavy traffic",
      "Strong data integrity with foreign keys and strict schema constraints",
      "Cost-effective, widely supported open-source database ecosystem",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "Custom Software Development", slug: "custom-software-development" },
    ],
  },

  // 11. PostgreSQL
  {
    id: "postgresql",
    slug: "postgresql",
    name: "PostgreSQL",
    category: "database",
    categoryLabel: "Databases & Storage",
    tagline: "Advanced enterprise-grade object-relational database for complex workloads",
    description:
      "PostgreSQL is an advanced, open-source object-relational database known for rock-solid reliability, extensibility, and SQL standards compliance. Macreel engineers PostgreSQL data layers for complex enterprise software, analytics, and high-concurrency APIs.",
    iconName: "database",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "MVCC (Multi-Version Concurrency Control) for high-throughput workloads",
      "Native JSONB support combining relational integrity with document flexibility",
      "Advanced indexing (B-tree, GIN, GiST) and full-text search",
      "Strict ACID compliance, partitioning, and complex analytical window queries",
    ],
    popularUseCases: [
      "Enterprise ERP, FinTech & Compliance-Heavy Platforms",
      "High-Concurrency SaaS Backends & REST/GraphQL APIs",
      "Geospatial & Logistics Tracking Systems",
      "Hybrid Relational + JSON Data Architectures",
    ],
    benefits: [
      "Enterprise-grade data integrity and zero-compromise concurrency handling",
      "Rich SQL capabilities reducing application-layer processing overhead",
      "Long-term scalability for growing datasets and complex reporting",
    ],
    relatedServices: [
      { title: "Custom Software Development", slug: "custom-software-development" },
      { title: "Enterprise Solutions", slug: "enterprise-solutions" },
    ],
  },

  // 12. MERN Stack
  {
    id: "mern-stack",
    slug: "mern-stack",
    name: "MERN Stack",
    category: "fullstack",
    categoryLabel: "Full-Stack Architectures",
    tagline: "MongoDB, Express.js, React.js & Node.js for modern full-stack web apps",
    description:
      "The MERN stack is a premier full-stack JavaScript solution engineered by Macreel Infosoft. Combining MongoDB, Express, React, and Node.js, MERN delivers unified development speed, reactive user interfaces, and robust web API backends.",
    iconName: "cpu",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "100% end-to-end JavaScript/TypeScript full-stack architecture",
      "Dynamic React.js frontend connected to lightweight Express/Node REST APIs",
      "Scalable document storage with MongoDB and Mongoose",
      "Stateful real-time data flows with WebSockets and JWT security",
    ],
    popularUseCases: [
      "Custom SaaS Platforms & Web Dashboards",
      "Interactive Social Networks & Community Forums",
      "Full-Featured E-Commerce Marketplaces",
      "Project Management & Collaborative Workflow Portals",
    ],
    benefits: [
      "Eliminates language context switching across frontend and backend",
      "Rapid time-to-market from MVP to enterprise scale",
      "High reusability of components, types, and validation schemas",
    ],
    relatedServices: [
      { title: "Web Design & Development", slug: "web-development" },
      { title: "Custom Software Development", slug: "custom-software-development" },
      { title: "E-Commerce Solutions", slug: "ecommerce-solutions" },
    ],
  },

  // 11. MEAN Stack
  {
    id: "mean-stack",
    slug: "mean-stack",
    name: "MEAN Stack",
    category: "fullstack",
    categoryLabel: "Full-Stack Architectures",
    tagline: "MongoDB, Express.js, Angular & Node.js for structured enterprise systems",
    description:
      "The MEAN stack brings together MongoDB, Express.js, Angular, and Node.js. With Angular's opinionated TypeScript architecture and Node's event-driven runtime, Macreel builds large-scale, structured enterprise portals and data-heavy business applications.",
    iconName: "cpu",
    proficiencyLevel: "Expert",
    keyFeatures: [
      "TypeScript-first full-stack development with strict typings",
      "Modular Angular frontend with two-way data binding and dependency injection",
      "High-throughput Express.js and Node.js backend services",
      "High-capacity JSON document persistence in MongoDB",
    ],
    popularUseCases: [
      "Enterprise Resource Management (ERP) & CRM Systems",
      "Healthcare Records & Patient Workflow Portals",
      "Multi-Branch Educational Institution Management Systems",
      "Complex Financial & Supply Chain Tracking Platforms",
    ],
    benefits: [
      "Standardized enterprise architecture ideal for large engineering teams",
      "Clear separation of concerns across MVC layers",
      "High maintainability, testability, and long-term upgradeability",
    ],
    relatedServices: [
      { title: "Custom Software Development", slug: "custom-software-development" },
      { title: "Enterprise Solutions", slug: "enterprise-solutions" },
      { title: "Web Design & Development", slug: "web-development" },
    ],
  },
];
