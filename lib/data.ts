export interface DocumentItem {
  title: string;
  note: string;
  image?: string;
}

export interface ExperienceItem {
  documents?: DocumentItem[];
  id: string;
  role: string;
  company: string;
  period: string;
  type: "Work" | "Internship" | "Organization" | "Certification";
    description: string[];
  photo?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: "Game Development" | "Web Development";
  period: string;
  role: string;
  description: string;
  highlights: string[];
  techStack: string[];
  coverImage?: string;
  gallery?: {
    src: string;
    caption: string;
  }[];
  terminalCommand?: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface AchievementItem {
  badge: string;
  metric: string;
  title: string;
  subtitle: string;
  documents?: DocumentItem[];
}

const bnspDocuments: DocumentItem[] = [
  {
    title: "Certificate",
    note: "BNSP Certificate of Competence - Junior Web Developer (sensitive details hidden)",
    image: "/projects/proofs/bnsp-front.jpg",
  },
  {
    title: "Competency Units",
    note: "Six assessed competency units (signatures hidden)",
    image: "/projects/proofs/bnsp-back.jpg",
  },
];

export const profileData = {
  name: "Vebby Ardita Manalu",
  shortName: "VEBBY ARDITA",
  headline: "IT & Administration, based in Medan",
  availability: "Open to IT, Web Development, and Administration roles",
  summary:
    "Information Systems graduate from Universitas Sam Ratulangi (GPA 3.96) with experience in web development, Unity-based educational games, and mining production administration. BNSP-certified Junior Web Developer. Detail-oriented, adaptable, and a happy team player.",
  location: "Medan, North Sumatra",
  phone: "+62 823 6186 7100",
  whatsappUrl: "https://wa.me/6282361867100",
  email: "vebbyardita@gmail.com",
  linkedinName: "Vebby Ardita Manalu",
  linkedinUrl: "https://www.linkedin.com/in/vebby-ardita-manalu-489a713aa",
  profilePhoto: "/projects/vebby-cutout.webp",
  education: {
    university: "Universitas Sam Ratulangi",
    degree: "Bachelor of Information Systems",
    period: "2022 - 2026",
    gpa: "3.96",
    graduated: "Graduated May 2026",
  },
};

export const experiences: ExperienceItem[] = [
  {
    id: "sma-admin",
    photo: "/projects/exp-sma-admin.jpg",
    role: "Production Admin",
    company: "PT Samudera Mulia Abadi",
    period: "Sep - Nov 2026",
    type: "Work",
    description: [
      "Recorded daily mining production data.",
      "Compiled daily production recaps, checking entries for accuracy.",
      "Prepared periodic operational reports.",
      "Kept field administration documents complete and organized.",
      "Used Microsoft Excel for data entry, validation, and production recaps.",
    ],
  },
  {
    id: "makasiow-intern",
    photo: "/projects/exp-makasiow-intern.jpg",
    role: "Web Developer Intern",
    company: "PT Media Makasiow Indonesia",
    period: "Jul - Aug 2025",
    type: "Internship",
    description: [
      "Contributed to the Visit Suluttenggo regional tourism website.",
      "Helped build and integrate features for the Travel Agent module.",
      "Designed UI components in Figma.",
      "Worked on responsive layouts for different screen sizes.",
      "Helped structure destination content for the website.",
    ],
  },
  {
    id: "himsifor",
    photo: "/projects/exp-himsifor.jpg",
    documents: [
      {
        title: "Treasurer Announcement",
        note: "Official HIMSIFOR UNSRAT post announcing Vebby Manalu as Treasurer",
        image: "/projects/proofs/himsifor-poster.jpg",
      },
    ],
    role: "General Treasurer",
    company: "Information Systems Student Association (HIMSIFOR)",
    period: "Feb 2025 - Mar 2026",
    type: "Organization",
    description: [
      "Served as General Treasurer of the student association.",
      "Managed budget records for association activities.",
      "Recorded and tracked cash flow.",
      "Prepared financial accountability reports.",
      "Coordinated fund distribution with academic and student event committees.",
    ],
  },
  {
    id: "bnsp-cert",
    photo: "/projects/proofs/bnsp-front.jpg",
    documents: bnspDocuments,
    role: "Junior Web Developer",
    company: "Indonesian Professional Certification Authority (BNSP)",
    period: "Issued Dec 2025 - valid 3 years",
    type: "Certification",
    description: [
      "Certified competent in implementing user interfaces.",
      "Assessed on executing programming commands for text, graphics, and multimedia.",
      "Assessed on organizing functions, files, and programming resources neatly.",
      "Assessed on writing code that follows guidelines and best practices, using structured programming.",
      "Assessed on using pre-existing libraries and components.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "ecosort-city-savior",
    coverImage: "/projects/ecosort.jpg",
    gallery: [{ src: "/projects/ecosort.jpg", caption: "EcoSort: City Savior during development in Unity" }],
    title: "ECOSORT: CITY SAVIOR",
    subtitle: "A WebGL Educational Game on Waste Sorting",
    category: "Game Development",
    period: "Completed May 2026 - Undergraduate Thesis",
    role: "Game Developer & UI Designer",
    description:
      "An interactive web-based (WebGL) educational game that teaches how to sort household waste correctly through an engaging simulation.",
    highlights: [
      "Built all gameplay mechanics, the scoring system, and game logic with Unity & C#.",
      "Designed the game UI and environmental education content from scratch.",
      "Undergraduate thesis in Information Systems, Universitas Sam Ratulangi.",
    ],
    techStack: ["Unity", "C#", "WebGL", "UI Design"],
    terminalCommand: "$ build EcoSort --webgl  -> build complete",
  },
  {
    slug: "visit-suluttenggo",
    coverImage: "/projects/visit-suluttenggo.jpg",
    gallery: [{ src: "/projects/visit-suluttenggo.jpg", caption: "Visit Suluttenggo homepage" }],
    title: "VISIT SULUTTENGGO",
    subtitle: "North Sulawesi & Gorontalo Tourism Portal",
    category: "Web Development",
    period: "2025 - Industry Internship",
    role: "Web Developer & UI/UX Designer",
    description:
      "A regional tourism platform for North Sulawesi and Gorontalo that helps travelers find top destinations and travel agency services.",
    highlights: [
      "Helped build and integrate the Travel Agent module for the tour provider directory.",
      "Designed responsive UI components in Figma and managed the destination content structure.",
    ],
    techStack: ["JavaScript", "HTML & CSS", "Figma", "Web Development"],
  },
  {
    slug: "sipanca",
    coverImage: "/projects/sipanca.jpg",
    gallery: [{ src: "/projects/sipanca.jpg", caption: "SIPANCA dashboard screens" }],
    title: "SIPANCA",
    subtitle:
      "Monitoring Platform for the Pancasila Student Profile Project (P5)",
    category: "Web Development",
    period: "2024 - National Competition Project",
    role: "Web Developer",
    description:
      "A web platform that helps schools monitor, document, and evaluate the Pancasila Student Profile Strengthening Project (P5).",
    highlights: [
      "Provides a structured progress-tracking flow for teachers and students.",
      "Developed as part of a national-level education innovation delegation.",
    ],
    techStack: ["JavaScript", "Node.js", "MySQL", "HTML & CSS"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Development",
    items: [
      {
        name: "C# & Unity",
        detail: "Educational games and interactive WebGL apps",
      },
      {
        name: "JavaScript & Node.js",
        detail: "Web logic and backend development",
      },
      {
        name: "HTML & CSS",
        detail: "Page structure and responsive interfaces",
      },
    ],
  },
  {
    category: "Data & Office",
    items: [
      {
        name: "Python & MySQL",
        detail: "Structured data processing and database management",
      },
      {
        name: "Microsoft Excel",
        detail: "Entry, validation, and recap of mining production data",
      },
      {
        name: "Microsoft Office",
        detail: "Operational reports & administrative documents",
      },
    ],
  },
  {
    category: "Design & Soft Skills",
    items: [
      { name: "Figma", detail: "Wireframing and UI/UX design" },
      {
        name: "Problem Solving",
        detail: "Careful analysis with an eye for data detail",
      },
      {
        name: "Team Collaboration",
        detail: "Used to working across teams and campus organizations",
      },
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    badge: "Academic",
    metric: "3.96",
    title: "Information Systems GPA",
    subtitle: "Universitas Sam Ratulangi, graduated May 2026",
  },
  {
    badge: "Certification",
    metric: "BNSP",
    title: "Junior Web Developer",
    subtitle: "National competency certificate in web development",
    documents: bnspDocuments,
  },
  {
    badge: "2024 Delegate",
    metric: "3 Events",
    title: "National Competitions",
    subtitle: "Represented campus at LIDM, GEMASTIK, and Abdidaya PPK Ormawa",
    documents: [
      {
        title: "LIDM 2024",
        note: "Rector's Decree: university-level winner with SIPANCA (team RAMBUTAN), Educational Digital Technology Innovation division, April 2024 (other students' details hidden)",
        image: "/projects/proofs/lidm.jpg",
      },
      {
        title: "GEMASTIK 2024",
        note: "Excerpt of the university delegation letter, Software Development division (other students' details hidden)",
        image: "/projects/proofs/gemastik.jpg",
      },
      {
        title: "Abdidaya PPK Ormawa 2024",
        note: "Certificate as a member of the PPK Ormawa 2024 implementation team, June - October 2024",
        image: "/projects/proofs/abdidaya.jpg",
      },
    ],
  },
];

export const volunteering = [
  {
    title: "Mobile App Visual Design Training with MIT App Inventor",
    description: "SMK Yadika Manado - Friday, 29 August 2025",
    photo: "/projects/volunteer-1.jpg",
  },
  {
    title: "Technology-Based Community Empowerment for Sustainable Tourism",
    description: "Kinilow Village, Tomohon City - Friday, 28 November 2025",
    photo: "/projects/volunteer-2.jpg",
  },
  {
    title: "Operator at the Cultural Seminar 'Wongken Wo Werun'",
    description: "Kinilow Village Office, North Tomohon - Wednesday, 1 July 2026, from 09.00 WITA",
    photo: "/projects/volunteer-3.jpg",
  },
];
