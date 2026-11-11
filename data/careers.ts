export interface JobOpening {
  id: string;
  title: string;
  department: "Engineering" | "Mobile" | "Design" | "Quality Assurance" | "Marketing";
  location: string;
  type: "Full-Time" | "Hybrid" | "Remote";
  experience: string;
  openings: number;
  description: string;
  requirements: string[];
  skills: string[];
}

export const jobOpeningsData: JobOpening[] = [
  {
    id: "dotnet-senior-dev",
    title: "Senior .NET / C# Developer",
    department: "Engineering",
    location: "Noida (Sector 62), India",
    type: "Full-Time",
    experience: "3 - 6 Years",
    openings: 3,
    description:
      "Join our enterprise systems team to architect and build mission-critical business platforms, ERP modules, and high-performance Web APIs using ASP.NET Core, C#, and Microsoft SQL Server.",
    requirements: [
      "Extensive experience with C#, ASP.NET Core, and Entity Framework Core",
      "Solid understanding of RESTful API design, microservices, and asynchronous programming",
      "Proficiency with Microsoft SQL Server, stored procedures, indexing, and performance tuning",
      "Familiarity with Git, CI/CD pipelines, and modern deployment environments",
    ],
    skills: [".NET Core", "C#", "ASP.NET MVC", "MSSQL", "Web APIs", "Azure"],
  },
  {
    id: "mern-fullstack-dev",
    title: "MERN Stack Developer (React / Node / Mongo)",
    department: "Engineering",
    location: "Noida (Sector 62) / Hybrid",
    type: "Full-Time",
    experience: "2 - 5 Years",
    openings: 4,
    description:
      "Looking for a skilled MERN Stack Engineer to develop responsive React.js frontend interfaces and scalable Node.js/Express backend APIs backed by MongoDB.",
    requirements: [
      "Strong hands-on experience in React.js, Redux / Zustand, and modern ES6+ JavaScript",
      "Proficient in Node.js, Express.js, and MongoDB / Mongoose ODM",
      "Experience with JWT authentication, role-based access control, and RESTful web services",
      "Experience deploying on AWS or Vercel and writing unit tests",
    ],
    skills: ["React.js", "Node.js", "MongoDB", "Express.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "mean-stack-dev",
    title: "Angular & MEAN Stack Developer",
    department: "Engineering",
    location: "Noida (Sector 62), India",
    type: "Full-Time",
    experience: "2 - 4 Years",
    openings: 2,
    description:
      "Seeking an Angular & Node.js specialist to build enterprise management portals, form-heavy dashboards, and real-time administrative consoles.",
    requirements: [
      "In-depth knowledge of Angular (v14+), RxJS, TypeScript, and Reactive Forms",
      "Hands-on experience in building backend REST APIs with Node.js & Express",
      "Proficiency with MongoDB or relational databases",
      "Understanding of component modularity and enterprise design patterns",
    ],
    skills: ["Angular", "TypeScript", "Node.js", "MongoDB", "RxJS", "REST API"],
  },
  {
    id: "mobile-react-native",
    title: "Mobile App Developer (React Native / Android & iOS)",
    department: "Mobile",
    location: "Noida (Sector 62), India",
    type: "Full-Time",
    experience: "2 - 5 Years",
    openings: 3,
    description:
      "Develop engaging, cross-platform mobile apps using React Native and Ionic. You will collaborate closely with UI/UX designers and backend teams to publish apps to Google Play Store and Apple App Store.",
    requirements: [
      "Proven track record building and publishing apps using React Native or Ionic",
      "Familiarity with native Android (Java/Kotlin) or iOS (Swift) bridge modules",
      "Experience integrating REST APIs, Push Notifications, and SQLite/AsyncStorage",
      "Understanding of Apple App Store and Google Play submission guidelines",
    ],
    skills: ["React Native", "Android", "iOS", "Ionic", "JavaScript", "Redux"],
  },
  {
    id: "frontend-web-dev",
    title: "Frontend Web Developer (HTML / CSS / JS / jQuery)",
    department: "Engineering",
    location: "Noida (Sector 62), India",
    type: "Full-Time",
    experience: "1 - 3 Years",
    openings: 2,
    description:
      "Create pixel-perfect, responsive websites and client web portals utilizing modern HTML5, CSS3, JavaScript, jQuery, and CSS frameworks.",
    requirements: [
      "High proficiency in semantic HTML5, CSS3, Flexbox, Grid, and responsive web design",
      "Experience with JavaScript (ES6+) and jQuery plugins",
      "Familiarity with Bootstrap, Tailwind CSS, or modern styling methodologies",
      "Good eye for design alignment, cross-browser consistency, and Core Web Vitals",
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "Responsive Design"],
  },
  {
    id: "qa-automation-engineer",
    title: "QA Software Tester (Manual & Automation)",
    department: "Quality Assurance",
    location: "Noida (Sector 62), India",
    type: "Full-Time",
    experience: "2 - 4 Years",
    openings: 2,
    description:
      "Perform end-to-end functional testing, regression audits, API testing with Postman, and automated regression suites across our web and mobile applications.",
    requirements: [
      "Solid experience in manual testing for web and mobile platforms",
      "Experience writing test plans, bug tickets, and test case documentation in Jira",
      "Knowledge of API testing with Postman and automated testing tools (Selenium/Cypress)",
      "Strong analytical mind and dedication to software quality and performance",
    ],
    skills: ["QA Testing", "Postman", "Selenium", "Jira", "Regression Testing", "API Testing"],
  },
];

export const careerPerks = [
  {
    title: "Cutting-Edge Tech Stack",
    desc: "Work on live enterprise systems using .NET Core, MERN, MEAN, React Native, and modern full-stack architectures.",
  },
  {
    title: "Fast-Track Career Growth",
    desc: "Bi-annual performance evaluations, skill certifications sponsorship, and rapid merit promotions.",
  },
  {
    title: "Collaborative Team Culture",
    desc: "Friendly, transparent environment with mentoring from seasoned software architects.",
  },
  {
    title: "Competitive Compensation",
    desc: "Market-leading salaries, project completion incentives, and health insurance coverage.",
  },
];

