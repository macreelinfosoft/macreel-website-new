export interface AdviserMember {
  name: string;
  role: string;
  image: string;
}

export interface DirectorMessageData {
  name: string;
  role: string;
  image: string;
  paragraphs: string[];
}

export interface VisionMissionItem {
  id: "vision" | "mission";
  title: string;
  tagline: string;
  image: string;
  paragraphs: string[];
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: string;
}

// 1. Director's Messages
export const directorMessages: DirectorMessageData[] = [
  {
    name: "Manish Tyagi",
    role: "Director (IT & Projects)",
    image: "/assets/team/manish.png",
    paragraphs: [
      "Welcome to Macreel Infosoft Pvt. Ltd., your premier choice for innovative IT solutions and cutting-edge technology.",
      "As the Director of Macreel Infosoft, I am thrilled to introduce you to our comprehensive range of services, designed to elevate your business in the digital era. Our commitment to excellence is evident in every project we undertake, whether it's website design & development, advanced software solutions, dynamic mobile app development, or effective digital marketing strategies.",
      "At Macreel Infosoft, we pride ourselves on being a top choice for IT Solutions in India. Our dedicated team is here to provide you with reliable software engineering, responsive mobile apps, and result-driven digital marketing services. We understand the unique needs of each client and deliver tailored solutions that ensure your business stands out in a competitive market.",
      "What truly differentiates us is our customer-centric approach. We don't just create technology; we build lasting partnerships. Our mission is to empower your business with innovative solutions and strategic advantages, making us one of the top IT solution providers in the industry.",
    ],
  },
  {
    name: "Priyanka Maindolia",
    role: "Director (Operations)",
    image: "/assets/team/priyankas.jpeg",
    paragraphs: [
      "At Macreel Infosoft Pvt. Ltd., sustainable business growth stems from treating client trust as our most important metric. When operational discipline is coupled with genuine transparency, dependable software and digital solutions naturally follow.",
      "As Director, my focus is on ensuring clear client communication, structured project governance, and long-term partnership longevity across every engagement—spanning custom software development, website design & development, mobile applications, and digital marketing.",
      "We are committed to delivering reliable, high-value IT solutions on schedule while fostering a dedicated, collaborative team culture focused on your organization's success.",
    ],
  },
];

// 2. Meet Our Advisers / Leadership Team (from macreel.co.in/ourteam)
export const advisersTeam: AdviserMember[] = [
  {
    name: "NR Tyagi",
    role: "Chairman",
    image: "/assets/team/team-1.jpg",
  },
  {
    name: "Manish Tyagi",
    role: "Director",
    image: "/assets/team/manish.png",
  },
  {
    name: "Priyanka Maindolia",
    role: "Director",
    image: "/assets/team/priyankas.jpeg",
  },
  {
    name: "Himanshu Gupta",
    role: "HR Head",
    image: "/assets/team/team-3.jpg",
  },
];

// 3. Vision & Mission (from macreel.co.in/visson)
export const visionMissionData: VisionMissionItem[] = [
  {
    id: "vision",
    title: "Our Vision",
    tagline: "Empowering Businesses Through Digital Innovation",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    paragraphs: [
      "At Macreel Infosoft Pvt. Ltd., our vision is to empower businesses to reach their full potential by delivering innovative and sustainable digital solutions. We aspire to be recognized as a top provider of IT services globally, setting new standards in website design & development, software solutions, mobile app development, and digital marketing.",
      "We are committed to creating a digital ecosystem where businesses can thrive, grow, and achieve long-term success by leveraging the power of technology. Driven by a customer-centric approach, our team works closely with each client to understand their unique challenges and goals, ensuring our solutions align with their vision.",
    ],
  },
  {
    id: "mission",
    title: "Our Mission",
    tagline: "Tailored, Scalable & Future-Ready IT Solutions",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    paragraphs: [
      "Our mission at Macreel Infosoft Pvt. Ltd. is to deliver top-notch IT services in Noida, India that are meticulously tailored to the specific requirements of our clients. By combining our expertise in website design & development, software solutions, mobile app development, and digital marketing with a deep understanding of our clients' industries, we provide services that are effective, innovative, and future-ready.",
      "We also recognize the importance of sustainability and social responsibility, and remain committed to supporting initiatives that make a positive impact on the communities we serve.",
    ],
  },
];

// 4. Key Strengths / Highlights (from macreel.co.in/about & homepage)
export const aboutHighlights: AboutHighlight[] = [
  {
    title: "Best IT Solutions",
    description:
      "Innovative, cutting-edge technologies with user-friendly, customized software and web solutions.",
    icon: "cpu",
  },
  {
    title: "Professional Staff",
    description:
      "Highly qualified developers, designers, and marketers collaborating seamlessly with a focus on quality and teamwork.",
    icon: "users",
  },
  {
    title: "State-of-the-Art Infrastructure",
    description:
      "Modern engineering infrastructure in Noida Sector 63 providing a productive environment for full-cycle delivery.",
    icon: "briefcase",
  },
  {
    title: "24/7 Support",
    description:
      "Our priority is client satisfaction—offering reliable technical assistance and post-launch support around the clock.",
    icon: "shield",
  },
  {
    title: "Affordable Price",
    description:
      "Budget-friendly custom software and digital solutions designed to deliver strong value without compromising on quality.",
    icon: "star",
  },
  {
    title: "Tailored Scalability",
    description:
      "Our solutions grow with your business, ensuring flexibility and seamless expansion as your needs evolve.",
    icon: "globe",
  },
];
