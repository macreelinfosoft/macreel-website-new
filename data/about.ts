export interface DirectorProfile {
  name: string;
  role: string;
  degree: string;
  experience: string;
  formerCompany: string;
  location: string;
  image: string;
  bio: string;
  quote: string;
  specialties: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  metric?: string;
}

export interface CompanyValueStory {
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  bulletPoints: string[];
}

// 1. Board of Directors Data
export const directorsData: DirectorProfile[] = [
  {
    name: "Manish Tyagi",
    role: "Director & Technology Strategist",
    degree: "MCA (Master of Computer Applications)",
    experience: "15+ Years Professional IT Experience",
    formerCompany: "Ex-HCL Technologies",
    location: "Haridwar, Uttarakhand / Noida Hub",
    image:
      "/assets/team/manish.png",
    bio: "With over 15 years of hands-on software engineering leadership, including extensive technical tenures at global IT giant HCL Technologies, Manish Tyagi spearheads Macreel Infosoft's technical roadmap, enterprise architecture standards, and large-scale systems delivery. Originally from Haridwar, his leadership ethos combines deep engineering rigor with a grounded, practical approach to solving business bottlenecks through rock-solid code.",
    quote:
      "True software engineering is not about complexity—it is about writing clean, reliable, and scalable architectures that quietly transform how enterprises work every single day.",
    specialties: [
      "Enterprise Architecture (.NET / C#)",
      "High-Concurrency Software Architectures",
      "Software Engineering Governance",
      "Large-Scale Database Design",
    ],
  },
  {
    name: "Priyanka Maindolia",
    role: "Director & Head of Operations",
    degree: "MBA (Master of Business Administration)",
    experience: "8+ Years Operations & Corporate Management",
    formerCompany: "Ex-Bank of America",
    location: "Ghaziabad, NCR / Noida Hub",
    image:
      "/assets/team/priyanka.png",
    bio: "Bringing over eight years of high-stakes corporate operations, strategic governance, and organizational management experience from leading Fortune 500 institutions including Bank of America, Priyanka Maindolia oversees Macreel Infosoft's business operations, client relationship longevity, human capital, and fiscal compliance. Based in Ghaziabad, she champions transparent client communication and operational excellence across every delivery sprint.",
    quote:
      "Sustainable business growth stems from treating client trust as our most sacred metric. When operational rigor is coupled with genuine transparency, exceptional software naturally follows.",
    specialties: [
      "Strategic Business Operations",
      "Client Partnership Governance",
      "Organizational Scaling & Talent",
      "Risk & Compliance Management",
    ],
  },
];

// 2. Company Milestones Timeline
export const companyTimeline: TimelineMilestone[] = [
  {
    year: "2011",
    title: "The Inception in Delhi-NCR",
    description:
      "Macreel Infosoft was founded with a clear mission: to build custom software, web portals, and database applications for growing businesses with 100% in-house accountability.",
    metric: "Founded in NCR",
  },
  {
    year: "2015",
    title: "Scaling Enterprise Systems",
    description:
      "Expanded into full-scale enterprise software, deploying customized ERP and institutional HRMS portals for manufacturing clients and educational foundations.",
    metric: "150+ Deliveries",
  },
  {
    year: "2019",
    title: "Mobile App & Enterprise Web Expansion",
    description:
      "Formed dedicated cross-platform mobile engineering (React Native, Android, iOS) and full-stack web application development practices.",
    metric: "350+ Projects",
  },
  {
    year: "2023",
    title: "ISO 9001:2015 Quality Certification",
    description:
      "Formally audited and certified for standardized software engineering lifecycles, rigorous security reviews, and verified 98% client SLA compliance.",
    metric: "ISO Certified",
  },
  {
    year: "Today",
    title: "Global Reach & Digital Excellence",
    description:
      "Headquartered in Noida Sector 63, operating as the trusted technology partner for 320+ enterprise clients across India, UAE, Europe, and North America.",
    metric: "650+ Projects Delivered",
  },
];

// 3. What We Value - Core Pillars with Visual Imagery
export const companyValuesStories: CompanyValueStory[] = [
  {
    number: "01",
    title: "Long-Term Partnerships Over Transactional Deals",
    tagline: "Relationships Built on Reliability",
    description:
      "We don't view client engagements as one-off projects. Over 70% of our annual business comes from long-standing clients who have partnered with Macreel for 5+ years because we stand behind our code.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    bulletPoints: [
      "Dedicated account managers & direct director access",
      "Long-term post-deployment warranty and SLA monitoring",
      "Transparent fixed-milestone pricing with zero surprises",
    ],
  },
  {
    number: "02",
    title: "100% In-House Technical Accountability",
    tagline: "Engineered by Real Leads in Noida",
    description:
      "We never outsource client work to unvetted third-party contractors. Every line of code, database design, and software architecture is crafted in-house by full-time software engineers at our Noida development center.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    bulletPoints: [
      "50+ full-time engineers, designers, and DevOps leads",
      "Direct code reviews and collaborative sprint planning",
      "Full IP and source code ownership transfer upon delivery",
    ],
  },
  {
    number: "03",
    title: "Grounded Roots, Global Delivery Standards",
    tagline: "Humility and Engineering Excellence",
    description:
      "Founded by leaders with roots in Haridwar and Ghaziabad who built their expertise at global corporations like HCL and Bank of America, our company blends grassroots humility with world-class engineering discipline.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    bulletPoints: [
      "Corporate values rooted in integrity and word-of-honor",
      "Modern agile practices with bi-weekly client demo calls",
      "ISO 9001:2015 audited quality and data confidentiality",
    ],
  },
];

