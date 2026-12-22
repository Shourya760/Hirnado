import { EMPTY_RESUME, normalizeResume } from "./storage";

const DATE_RANGE_RE =
  /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}\s*[-–—]\s*(?:Present|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4})|\b\d{4}\s*[-–—]\s*(?:Present|\d{4}))\s*$/i;

const SINGLE_DATE_RE =
  /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\b(?:19|20)\d{2})\s*$/i;

const HEADING_MAP = {
  SUMMARY: "summary",
  PROFILE: "summary",
  ABOUT: "summary",
  EDUCATION: "education",
  PROJECTS: "projects",
  EXPERIENCE: "experience",
  "WORK EXPERIENCE": "experience",
  INTERNSHIPS: "experience",
  SKILLS: "skills",
  "TECHNICAL SKILLS": "skills",
  CERTIFICATIONS: "certifications",
  CERTIFICATES: "certifications",
};

const stripBullet = (line) => line.replace(/^[•●▪*\-]\s*/, "").trim();

export function parseImportedResume(rawText) {
  const trimmed = String(rawText || "").trim();
  if (!trimmed) throw new Error("Paste resume text or choose a .json / .txt file first.");

  if (trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed);
    return normalizeResume(parsed);
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const next = structuredClone(EMPTY_RESUME);
  next.skillGroups = [];

  const fullText = lines.slice(0, 6).join(" ");
  const emailMatch = fullText.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  const phoneMatch = fullText.match(/(\+?\d[\d\s\-()]{7,}\d)/);
  const linkedinMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s•|,]+/i);
  const githubMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s•|,]+/i);
  const urlMatches = fullText.match(/https?:\/\/[^\s•|,]+/gi) || [];

  if (emailMatch) next.basics.email = emailMatch[0];
  if (phoneMatch) next.basics.phone = phoneMatch[0].trim();
  if (linkedinMatch) next.basics.linkedin = linkedinMatch[0].replace(/^https?:\/\//i, "");
  if (githubMatch) next.basics.github = githubMatch[0].replace(/^https?:\/\//i, "");

  for (const rawUrl of urlMatches) {
    if (!/linkedin\.com|github\.com/i.test(rawUrl)) {
      next.basics.extraLinks.push({
        id: crypto.randomUUID(),
        label: rawUrl.replace(/^https?:\/\//i, ""),
        url: rawUrl,
      });
    }
  }

  if (lines[0]) next.basics.fullName = lines[0];

  let idx = 1;
  while (idx < lines.length && idx < 5) {
    const line = lines[idx];
    const upper = line.toUpperCase();
    if (HEADING_MAP[upper]) break;

    if (/[•|@]/.test(line) || /linkedin\.com|github\.com/i.test(line)) {
      const tokens = line.split(/[•|]/).map((t) => t.trim()).filter(Boolean);
      const locCandidate = tokens.find(
        (t) => !/@|linkedin\.com|github\.com|http/i.test(t) && !/^\+?\d[\d\s\-()]{7,}$/.test(t)
      );
      if (locCandidate && !next.basics.location) next.basics.location = locCandidate;
      idx += 1;
    } else {
      break;
    }
  }

  let currentSection = "summary";
  const buckets = {
    summary: [],
    education: [],
    projects: [],
    experience: [],
    skills: [],
    certifications: [],
  };
  const customBuckets = new Map();

  for (; idx < lines.length; idx += 1) {
    const line = lines[idx];
    const normalizedHeading = line.replace(/[:\-_]+$/, "").trim().toUpperCase();

    if (HEADING_MAP[normalizedHeading]) {
      currentSection = HEADING_MAP[normalizedHeading];
      continue;
    }

    if (line.length <= 36 && /^[A-Z][A-Z\s&/]{2,}$/.test(normalizedHeading)) {
      const customId = `custom-${normalizedHeading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      if (!customBuckets.has(customId)) {
        customBuckets.set(customId, { id: customId, title: line.replace(/[:]+$/, "").trim(), lines: [] });
      }
      currentSection = customId;
      continue;
    }

    if (buckets[currentSection]) {
      buckets[currentSection].push(line);
    } else if (customBuckets.has(currentSection)) {
      customBuckets.get(currentSection).lines.push(line);
    }
  }

  next.basics.summary = buckets.summary.join(" ");

  // Parse Skills
  for (const line of buckets.skills) {
    const colonIdx = line.indexOf(":");
    if (colonIdx > 0) {
      const category = line.slice(0, colonIdx).replace(/:+$/, "").trim();
      const items = line
        .slice(colonIdx + 1)
        .replace(/^:+/, "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (category && items.length) {
        next.skillGroups.push({ id: crypto.randomUUID(), category, items });
      }
    }
  }
  if (next.skillGroups.length === 0 && buckets.skills.length > 0) {
    next.skillGroups.push({
      id: "grp-1",
      category: "Skills",
      items: buckets.skills.join(", ").split(",").map((s) => s.trim()).filter(Boolean),
    });
  }
  if (next.skillGroups.length === 0) {
    next.skillGroups = structuredClone(EMPTY_RESUME.skillGroups);
  }

  // Parse Certifications
  for (const line of buckets.certifications) {
    let rest = stripBullet(line);
    let year = "";
    const dateMatch = rest.match(SINGLE_DATE_RE);
    if (dateMatch) {
      year = dateMatch[1];
      rest = rest.slice(0, dateMatch.index).trim();
    }
    const byParts = rest.split(/\s+by\s+/i);
    next.certifications.push({
      id: crypto.randomUUID(),
      title: byParts[0]?.trim() || rest,
      issuer: byParts[1]?.trim() || "",
      year,
      url: "",
    });
  }

  // Parse Education
  let currentEdu = null;
  for (const line of buckets.education) {
    const rangeMatch = line.match(DATE_RANGE_RE);
    if (rangeMatch) {
      if (currentEdu) next.education.push(currentEdu);
      const [startDate = "", endDate = ""] = rangeMatch[1].split(/[-–—]/).map((s) => s.trim());
      currentEdu = {
        id: crypto.randomUUID(),
        degree: line.slice(0, rangeMatch.index).trim(),
        school: "",
        location: "",
        startDate,
        endDate,
        gpa: "",
        highlights: [],
      };
    } else if (currentEdu) {
      const gpaMatch = line.match(/GPA\s*:\s*(.+)$/i);
      if (gpaMatch && !currentEdu.school) {
        currentEdu.gpa = gpaMatch[1].trim();
        currentEdu.school = line.slice(0, gpaMatch.index).trim();
      } else if (gpaMatch) {
        currentEdu.gpa = gpaMatch[1].trim();
      } else if (!currentEdu.school) {
        currentEdu.school = line;
      } else {
        currentEdu.highlights.push(
          /^[•●▪*\-]/.test(line) ? `- ${stripBullet(line)}` : line
        );
      }
    }
  }
  if (currentEdu) next.education.push(currentEdu);

  // Parse Projects
  let currentProj = null;
  for (const line of buckets.projects) {
    const rangeMatch = line.match(DATE_RANGE_RE);
    if (rangeMatch && !/^[•●▪*\-]/.test(line)) {
      if (currentProj) next.projects.push(currentProj);
      currentProj = {
        id: crypto.randomUUID(),
        name: line.slice(0, rangeMatch.index).trim(),
        techStack: "",
        url: "",
        date: rangeMatch[1].trim(),
        bullets: [],
      };
    } else if (currentProj) {
      if (/^tech\s*stack\s*:/i.test(line)) {
        currentProj.techStack = line.replace(/^tech\s*stack\s*:/i, "").trim();
      } else {
        currentProj.bullets.push(stripBullet(line));
      }
    }
  }
  if (currentProj) next.projects.push(currentProj);

  // Parse Experience
  let currentExp = null;
  for (const line of buckets.experience) {
    const rangeMatch = line.match(DATE_RANGE_RE);
    if (rangeMatch && !/^[•●▪*\-]/.test(line)) {
      if (currentExp) next.experience.push(currentExp);
      const [startDate = "", endDate = ""] = rangeMatch[1].split(/[-–—]/).map((s) => s.trim());
      const titlePart = line.slice(0, rangeMatch.index).trim();
      const [role, company = ""] = titlePart.split(/\s*[—–·|@]\s*/);
      currentExp = {
        id: crypto.randomUUID(),
        role: role || titlePart,
        company,
        location: "",
        startDate,
        endDate,
        current: /present/i.test(endDate),
        bullets: [],
      };
    } else if (currentExp) {
      currentExp.bullets.push(stripBullet(line));
    }
  }
  if (currentExp) next.experience.push(currentExp);

  // Custom sections from unrecognized all-caps headings
  for (const custom of customBuckets.values()) {
    next.customSections.push({
      id: custom.id,
      title: custom.title,
      items: [
        {
          id: crypto.randomUUID(),
          heading: "",
          subheading: "",
          date: "",
          url: "",
          bullets: custom.lines.map(stripBullet),
        },
      ],
    });
  }

  return normalizeResume(next);
}
