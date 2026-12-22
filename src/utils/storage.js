export const FONT_STYLES = [
  { id: "sans", label: "Sans", styleClass: "font-sans" },
  { id: "serif", label: "Serif", styleClass: "font-serif" },
  { id: "mono", label: "Mono", styleClass: "font-mono" },
];

export const FONT_SIZES = [
  { id: "sm", label: "Compact", short: "S", bodyClass: "text-[10px] leading-[1.4]" },
  { id: "md", label: "Standard", short: "M", bodyClass: "text-[11px] leading-[1.46]" },
  { id: "lg", label: "Large", short: "L", bodyClass: "text-[12px] leading-[1.52]" },
];

export const DEFAULT_SECTION_ORDER = [
  "summary",
  "education",
  "projects",
  "experience",
  "skills",
  "certifications",
];

export const BUILTIN_SECTION_LABELS = {
  basics: "Header & Summary",
  summary: "Profile Summary",
  education: "Education",
  projects: "Projects",
  experience: "Experience",
  skills: "Skills",
  certifications: "Certifications",
};

export const SUMMARY_EXAMPLES = [
  {
    label: "Tech Student",
    text: "Computer Science student passionate about **Web Development, Data Analytics, and AI/ML**. Skilled in programming and problem-solving, with hands-on experience building projects. Eager to apply technical skills and grow as a software developer.",
  },
  {
    label: "Full-Stack",
    text: "Full-Stack Software Engineer with experience building scalable **React, Node.js, and MongoDB/PostgreSQL** web applications. Focused on clean architecture, REST APIs, and responsive UI.",
  },
  {
    label: "Frontend",
    text: "Frontend Developer specializing in **React, TypeScript, and Tailwind CSS**. Experienced in component-based UI architecture, client-side routing, and fast Vite production builds.",
  },
];

export const ACTION_VERBS = [
  "Developed",
  "Implemented",
  "Built",
  "Designed",
  "Integrated",
  "Created",
  "Optimized",
  "Led",
];

export const TECH_SKILL_SUGGESTIONS = {
  "Languages & Frameworks": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React Js",
    "Tailwind CSS",
    "Node Js",
    "Express Js",
    "MongoDB",
    "REST APIs",
    "Python",
    "C",
  ],
  "Developer Tools": ["Git", "GitHub", "VS Code", "Postman", "Vercel", "NPM", "Docker"],
};

export const EMPTY_RESUME = {
  basics: {
    fullName: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    extraLinks: [],
    summary: "",
  },
  education: [],
  projects: [],
  experience: [],
  skillGroups: [
    { id: "grp-lang", category: "Languages & Frameworks", items: [] },
    { id: "grp-tools", category: "Developer Tools", items: [] },
  ],
  certifications: [],
  customSections: [],
  theme: {
    fontStyle: "sans",
    fontSize: "sm",
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
  },
};

export const SAMPLE_PRESETS = [
  {
    ...EMPTY_RESUME,
    basics: {
      fullName: "Aarav Verma",
      headline: "",
      email: "aarav.verma@example.com",
      phone: "9876543210",
      location: "New Delhi",
      linkedin: "linkedin.com/in/aarav-verma",
      github: "github.com/aaravverma",
      extraLinks: [],
      summary:
        "Engineering student passionate about **Web Development, Data Analytics, and AI/ML**. Skilled in programming and problem-solving, with hands-on experience building projects. Eager to apply my technical skills, learn new technologies, and grow as a software developer.",
    },
    education: [
      {
        id: "edu-1",
        school: "ABES Engineering College (AKTU)",
        degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
        location: "",
        startDate: "Sep 2024",
        endDate: "Sep 2028",
        gpa: "8.4/10 CGPA",
        highlights: [
          "Gold Medal – Technical Hackathon",
          "- Won 1st Place in the college technical competition by demonstrating strong debugging and problem-solving skills.",
        ],
      },
      {
        id: "edu-2",
        school: "Central Public School (CBSE)",
        degree: "Higher Secondary (Class XII)",
        location: "",
        startDate: "Apr 2023",
        endDate: "May 2024",
        gpa: "86.5%",
        highlights: ["Science Stream (Physics, Chemistry, Mathematics)"],
      },
    ],
    projects: [
      {
        id: "proj-1",
        name: "Editorial Publishing Platform",
        techStack: "React 19, Vite, Tailwind CSS 4, Node.js, Express.js 5, MongoDB, Mongoose, JWT, Axios",
        url: "https://github.com/aaravverma/editorial-platform",
        date: "Aug 2025 - Present",
        bullets: [
          "Developed a **full-stack editorial publishing platform** using the MERN stack, featuring a responsive UI, component-based architecture, and RESTful API integration.",
          "Implemented **secure user authentication and authorization** using JSON Web Tokens (JWT), bcrypt password hashing, and protected API routes.",
        ],
      },
      {
        id: "proj-2",
        name: "Developer Portfolio",
        techStack: "React 19, Vite, Tailwind CSS 4, React Router 7, Lucide React",
        url: "https://github.com/aaravverma/portfolio",
        date: "May 2025 - Present",
        bullets: [
          "Developed a **personal portfolio website** with reusable React components, client-side routing, and responsive Tailwind CSS 4 styling.",
        ],
      },
    ],
    skillGroups: [
      {
        id: "grp-lang",
        category: "Languages & Frameworks",
        items: ["HTML5", "CSS3", "JavaScript", "React Js", "Tailwind CSS", "Node Js", "Express Js", "MongoDB", "REST APIs", "Python", "C"],
      },
      {
        id: "grp-tools",
        category: "Developer Tools",
        items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "NPM"],
      },
    ],
    certifications: [
      { id: "cert-1", title: "Exploratory Data Analysis", issuer: "nasscomfoundation", year: "Aug 2025", url: "https://example.com/cert-eda" },
      { id: "cert-2", title: "Oracle Cloud Infrastructure Certified AI Foundations Associate", issuer: "Oracle University", year: "Nov 2025", url: "" },
    ],
  },
  {
    ...EMPTY_RESUME,
    basics: {
      fullName: "Riya Sharma",
      headline: "Frontend Developer",
      email: "riya.sharma@example.com",
      phone: "9811223344",
      location: "Bengaluru",
      linkedin: "linkedin.com/in/riyasharma",
      github: "github.com/riyasharma",
      extraLinks: [{ id: "lnk-r1", label: "riyasharma.dev", url: "https://riyasharma.dev" }],
      summary:
        "Frontend Engineer focused on **React, TypeScript, and accessible design systems**. Experienced in optimizing web performance and shipping clean component libraries.",
    },
    education: [
      {
        id: "edu-r1",
        school: "Delhi Technological University",
        degree: "B.Tech in Software Engineering",
        location: "",
        startDate: "2021",
        endDate: "2025",
        gpa: "8.8/10 CGPA",
        highlights: ["Dean's Merit List 2024"],
      },
    ],
    experience: [
      {
        id: "exp-r1",
        company: "PixelCraft Studio",
        role: "Frontend Developer Intern",
        location: "Remote",
        startDate: "Jan 2025",
        endDate: "Present",
        current: true,
        bullets: [
          "Built **reusable dashboard widgets** in React and Tailwind CSS, cutting UI development time by 30%.",
          "Reduced initial bundle size by **28%** via route-level code splitting in Vite.",
        ],
      },
    ],
    projects: [
      {
        id: "proj-r1",
        name: "KanbanFlow Task Board",
        techStack: "React, TypeScript, Tailwind CSS, Zustand",
        url: "https://github.com/riyasharma/kanbanflow",
        date: "2025",
        bullets: [
          "Created a **keyboard-accessible drag-and-drop board** with local persistence and dark theme support.",
        ],
      },
    ],
    skillGroups: [
      { id: "grp-lang", category: "Frontend & Languages", items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
      { id: "grp-tools", category: "Developer Tools", items: ["Git", "Vite", "Figma", "Playwright", "Vercel"] },
    ],
    certifications: [
      { id: "cert-r1", title: "Meta Front-End Developer Certificate", issuer: "Coursera", year: "2024", url: "" },
    ],
  },
  {
    ...EMPTY_RESUME,
    basics: {
      fullName: "Kabir Nair",
      headline: "Backend & Cloud Engineer",
      email: "kabir.nair@example.com",
      phone: "9988776655",
      location: "Hyderabad",
      linkedin: "linkedin.com/in/kabirnair",
      github: "github.com/kabirnair",
      extraLinks: [{ id: "lnk-k1", label: "leetcode.com/u/kabirnair", url: "https://leetcode.com/u/kabirnair" }],
      summary:
        "Backend Engineer passionate about **distributed systems, Go, Node.js, and AWS**. Experienced in designing fault-tolerant APIs, database indexing, and containerized deployments.",
    },
    education: [
      {
        id: "edu-k1",
        school: "IIIT Hyderabad",
        degree: "B.Tech in Computer Science",
        location: "",
        startDate: "2020",
        endDate: "2024",
        gpa: "8.6/10",
        highlights: [],
      },
    ],
    experience: [
      {
        id: "exp-k1",
        company: "ScaleOps Cloud",
        role: "Software Engineer",
        location: "Hyderabad",
        startDate: "Jul 2024",
        endDate: "Present",
        current: true,
        bullets: [
          "Engineered **high-throughput REST and webhook workers** in Node.js and Redis processing 4M+ jobs daily.",
          "Optimized PostgreSQL query plans and composite indexes, lowering **p95 latency by 42%**.",
        ],
      },
    ],
    projects: [
      {
        id: "proj-k1",
        name: "MiniKV Distributed Store",
        techStack: "Go, gRPC, Docker, BoltDB",
        url: "https://github.com/kabirnair/minikv",
        date: "2024",
        bullets: [
          "Implemented a **replicated key-value store** with leader election and snapshot recovery.",
        ],
      },
    ],
    skillGroups: [
      { id: "grp-lang", category: "Backend & Languages", items: ["Go", "Node.js", "Python", "TypeScript", "PostgreSQL", "Redis", "MongoDB"] },
      { id: "grp-tools", category: "Cloud & DevOps", items: ["Docker", "AWS", "Linux", "GitHub Actions", "Nginx"] },
    ],
    certifications: [
      { id: "cert-k1", title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", year: "2025", url: "" },
    ],
  },
];

export const getRandomSampleResume = () => {
  const idx = Math.floor(Math.random() * SAMPLE_PRESETS.length);
  return normalizeResume(structuredClone(SAMPLE_PRESETS[idx]));
};

const STORAGE_KEY = "hirnado_resume_data";

export const normalizeResume = (data = {}) => {
  const customSections = Array.isArray(data.customSections) ? data.customSections : [];
  const validIds = [...DEFAULT_SECTION_ORDER, ...customSections.map((s) => s.id)];
  const incomingOrder = Array.isArray(data?.theme?.sectionOrder) ? data.theme.sectionOrder : [];

  const mergedOrder = [
    ...incomingOrder.filter((id) => validIds.includes(id)),
    ...validIds.filter((id) => !incomingOrder.includes(id)),
  ];

  const rawBasics = data.basics || {};
  const extraLinks = Array.isArray(rawBasics.extraLinks)
    ? rawBasics.extraLinks
    : rawBasics.website
      ? [{ id: "lnk-legacy", label: rawBasics.website.replace(/^https?:\/\//i, ""), url: rawBasics.website }]
      : [];

  return {
    ...EMPTY_RESUME,
    ...data,
    basics: { ...EMPTY_RESUME.basics, ...rawBasics, extraLinks },
    education: Array.isArray(data.education) ? data.education : [],
    projects: Array.isArray(data.projects) ? data.projects : [],
    experience: Array.isArray(data.experience) ? data.experience : [],
    skillGroups:
      Array.isArray(data.skillGroups) && data.skillGroups.length > 0
        ? data.skillGroups
        : EMPTY_RESUME.skillGroups,
    certifications: Array.isArray(data.certifications) ? data.certifications : [],
    customSections,
    theme: {
      ...EMPTY_RESUME.theme,
      ...(data.theme || {}),
      sectionOrder: mergedOrder,
      hiddenSections: Array.isArray(data?.theme?.hiddenSections) ? data.theme.hiddenSections : [],
    },
  };
};

export const getStoredResume = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeResume(JSON.parse(saved)) : getRandomSampleResume();
  } catch {
    return getRandomSampleResume();
  }
};

export const saveStoredResume = (data) => {
  const normalized = normalizeResume(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
};
