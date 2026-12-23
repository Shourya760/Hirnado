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
    return saved ? normalizeResume(JSON.parse(saved)) : EMPTY_RESUME;
  } catch {
    return EMPTY_RESUME;
  }
};

export const saveStoredResume = (data) => {
  const normalized = normalizeResume(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
};
