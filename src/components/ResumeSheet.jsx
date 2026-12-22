import { ExternalLink } from "lucide-react";
import { DEFAULT_SECTION_ORDER, FONT_SIZES, FONT_STYLES } from "../utils/storage";

const normalizeHref = (value) => {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
};

// Safely renders **bold** spans without raw HTML injection.
function RichText({ text }) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={idx} className="font-bold text-zinc-950">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default function ResumeSheet({ resume, activeSection, onSelectSection }) {
  const b = resume?.basics || {};
  const theme = resume?.theme || {};
  const accent = theme.accentColor || "#18181b";
  const headerAlign = theme.headerAlign === "left" ? "left" : "center";
  const underlineLinks = theme.underlineLinks !== false;
  const fontClass = (FONT_STYLES.find((f) => f.id === theme.fontStyle) || FONT_STYLES[0]).styleClass;
  const sizeClass = (FONT_SIZES.find((s) => s.id === theme.fontSize) || FONT_SIZES[0]).bodyClass;
  const hidden = theme.hiddenSections || [];
  const order = theme.sectionOrder || DEFAULT_SECTION_ORDER;
  const customMap = Object.fromEntries((resume.customSections || []).map((s) => [s.id, s]));

  const contactItems = [
    b.location && { label: b.location },
    b.email && { label: b.email, href: `mailto:${b.email}`, link: true },
    b.phone && { label: b.phone },
    b.linkedin && { label: b.linkedin.replace(/^https?:\/\//i, ""), href: normalizeHref(b.linkedin), link: true },
    b.github && { label: b.github.replace(/^https?:\/\//i, ""), href: normalizeHref(b.github), link: true },
    b.website && { label: b.website.replace(/^https?:\/\//i, ""), href: normalizeHref(b.website), link: true },
    ...(b.extraLinks || [])
      .filter((link) => link.url?.trim())
      .map((link) => ({
        label: (link.label || link.url).replace(/^https?:\/\//i, ""),
        href: normalizeHref(link.url),
        link: true,
      })),
  ].filter(Boolean);

  const sectionWrapperClass = (sectionId) => {
    const isSelected = activeSection === sectionId;
    return `group relative rounded-lg px-2 py-1.5 -mx-2 transition cursor-pointer print:p-0 print:m-0 print:ring-0 print:bg-transparent ${
      isSelected
        ? "ring-2 ring-[#4639C9]/70 bg-[#4639C9]/[0.03]"
        : "hover:bg-zinc-100/70 hover:ring-1 hover:ring-zinc-300"
    }`;
  };

  const sectionTag = (label) => (
    <span className="no-print pointer-events-none absolute right-2 top-1.5 opacity-0 group-hover:opacity-100 rounded bg-[#0F102B] px-1.5 py-0.5 text-[9px] font-semibold text-white transition">
      Edit {label}
    </span>
  );

  const sectionHeading = (title) => (
    <h2
      className="text-[10.5px] font-bold uppercase tracking-wide pb-0.5 mb-1.5 border-b"
      style={{ color: accent, borderColor: accent }}
    >
      {title}
    </h2>
  );

  const renderBullets = (lines = []) => {
    const clean = lines.filter((line) => line.trim());
    if (clean.length === 0) return null;
    return (
      <ul className="mt-1 list-disc pl-5 space-y-0.5 text-zinc-800">
        {clean.map((line, i) => (
          <li key={i}>
            <RichText text={line} />
          </li>
        ))}
      </ul>
    );
  };

  const renderSection = (key) => {
    if (hidden.includes(key)) return null;

    if (key === "summary") {
      if (!b.summary?.trim()) return null;
      return (
        <div
          key={key}
          role="button"
          tabIndex={0}
          onClick={() => onSelectSection?.("basics")}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelectSection?.("basics"))}
          className={sectionWrapperClass("basics")}
        >
          {sectionTag("Summary")}
          <p className="text-zinc-800">
            <RichText text={b.summary} />
          </p>
        </div>
      );
    }

    if (key === "education") {
      if (!resume.education?.length) return null;
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.("education")}
          className={sectionWrapperClass("education")}
        >
          {sectionTag("Education")}
          {sectionHeading("Education")}
          <div className="space-y-2">
            {resume.education.map((edu) => {
              const notes = (edu.highlights || []).filter((line) => line.trim());
              const plainNotes = notes.filter((line) => !line.trim().startsWith("- "));
              const bulletNotes = notes
                .filter((line) => line.trim().startsWith("- "))
                .map((line) => line.trim().slice(2));

              return (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-bold text-zinc-950">{edu.degree || "Degree"}</p>
                    {(edu.startDate || edu.endDate) && (
                      <p className="font-bold text-zinc-900">
                        {[edu.startDate, edu.endDate].filter(Boolean).join(" - ")}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-zinc-700">
                    <p>{[edu.school, edu.location].filter(Boolean).join(" · ")}</p>
                    {edu.gpa && (
                      <p>
                        <strong className="font-semibold text-zinc-900">GPA:</strong> {edu.gpa}
                      </p>
                    )}
                  </div>

                  {(plainNotes.length > 0 || bulletNotes.length > 0) && (
                    <div className="mt-1 pl-3.5 space-y-0.5 text-zinc-800">
                      {plainNotes.map((line, idx) => (
                        <p key={idx} className={idx === 0 && bulletNotes.length > 0 ? "font-bold text-zinc-900" : ""}>
                          <RichText text={line} />
                        </p>
                      ))}
                      {renderBullets(bulletNotes)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === "projects") {
      if (!resume.projects?.length) return null;
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.("projects")}
          className={sectionWrapperClass("projects")}
        >
          {sectionTag("Projects")}
          {sectionHeading("Projects")}
          <div className="space-y-2.5">
            {resume.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-bold text-zinc-950 inline-flex items-center gap-1.5">
                    <span>{proj.name || "Project"}</span>
                    {proj.url && (
                      <a
                        href={normalizeHref(proj.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${proj.name || "project"} link`}
                        className="text-zinc-600 hover:text-zinc-950 inline-flex items-center"
                      >
                        <ExternalLink size={10} aria-hidden="true" />
                      </a>
                    )}
                  </p>
                  {proj.date && <span className="font-bold text-zinc-900">{proj.date}</span>}
                </div>

                <div className="pl-3.5 mt-0.5">
                  {proj.techStack && (
                    <p className="text-zinc-800">
                      <strong className="font-bold text-zinc-950">Tech Stack:</strong> {proj.techStack}
                    </p>
                  )}
                  {renderBullets(proj.bullets)}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === "experience") {
      if (!resume.experience?.length) return null;
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.("experience")}
          className={sectionWrapperClass("experience")}
        >
          {sectionTag("Experience")}
          {sectionHeading("Experience")}
          <div className="space-y-2.5">
            {resume.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-bold text-zinc-950">
                    {exp.role || "Role"}
                    {exp.company ? <span className="font-normal text-zinc-700"> — {exp.company}</span> : null}
                  </p>
                  <p className="font-bold text-zinc-900">
                    {[exp.startDate, exp.current ? "Present" : exp.endDate].filter(Boolean).join(" - ")}
                  </p>
                </div>
                {exp.location && <p className="text-zinc-600">{exp.location}</p>}
                <div className="pl-3.5">{renderBullets(exp.bullets)}</div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === "skills") {
      const activeGroups = (resume.skillGroups || []).filter((g) => g.items?.length > 0);
      if (activeGroups.length === 0) return null;
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.("skills")}
          className={sectionWrapperClass("skills")}
        >
          {sectionTag("Skills")}
          {sectionHeading("Skills")}
          <div className="space-y-0.5">
            {activeGroups.map((grp) => (
              <p key={grp.id} className="text-zinc-800">
                <strong className="font-bold text-zinc-950">{grp.category}: </strong>
                {grp.items.join(", ")}
              </p>
            ))}
          </div>
        </section>
      );
    }

    if (key === "certifications") {
      if (!resume.certifications?.length) return null;
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.("certifications")}
          className={sectionWrapperClass("certifications")}
        >
          {sectionTag("Certifications")}
          {sectionHeading("Certifications")}
          <ul className="space-y-0.5 text-zinc-800">
            {resume.certifications.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="inline-flex flex-wrap items-center gap-1">
                  <strong className="font-bold text-zinc-950">{cert.title}</strong>
                  {cert.url && (
                    <a
                      href={normalizeHref(cert.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${cert.title} certificate`}
                      className="text-zinc-600 hover:text-zinc-950 inline-flex items-center"
                    >
                      <ExternalLink size={10} aria-hidden="true" />
                    </a>
                  )}
                  {cert.issuer && (
                    <span>
                      by <strong className="font-bold text-zinc-950">{cert.issuer}</strong>
                    </span>
                  )}
                </span>
                {cert.year && <span className="font-bold text-zinc-900">{cert.year}</span>}
              </li>
            ))}
          </ul>
        </section>
      );
    }

    const custom = customMap[key];
    if (custom && custom.items?.length > 0) {
      return (
        <section
          key={key}
          onClick={() => onSelectSection?.(custom.id)}
          className={sectionWrapperClass(custom.id)}
        >
          {sectionTag(custom.title || "Section")}
          {sectionHeading(custom.title || "Additional")}
          <div className="space-y-2">
            {custom.items.map((item) => (
              <div key={item.id}>
                {(item.heading || item.date) && (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-bold text-zinc-950 inline-flex items-center gap-1.5">
                      <span>{item.heading}</span>
                      {item.url && (
                        <a
                          href={normalizeHref(item.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${item.heading || "link"}`}
                          className="text-zinc-600 hover:text-zinc-950 inline-flex items-center"
                        >
                          <ExternalLink size={10} aria-hidden="true" />
                        </a>
                      )}
                    </p>
                    {item.date && <span className="font-bold text-zinc-900">{item.date}</span>}
                  </div>
                )}
                {item.subheading && <p className="text-zinc-700">{item.subheading}</p>}
                <div className={item.heading ? "pl-3.5" : ""}>{renderBullets(item.bullets)}</div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    return null;
  };

  return (
    <article
      className={`print-sheet bg-white text-zinc-900 border border-zinc-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-2.5 ${fontClass} ${sizeClass}`}
    >
      <header
        onClick={() => onSelectSection?.("basics")}
        className={`${sectionWrapperClass("basics")} ${headerAlign === "left" ? "text-left" : "text-center"}`}
      >
        {sectionTag("Header")}
        <h1 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: accent }}>
          {b.fullName || "Your Name"}
        </h1>
        {b.headline && <p className="text-[11px] font-medium text-zinc-600 mt-0.5">{b.headline}</p>}

        {contactItems.length > 0 && (
          <div
            className={`mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-zinc-600 ${
              headerAlign === "left" ? "justify-start" : "justify-center"
            }`}
          >
            {contactItems.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">•</span>}
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={
                      item.link && underlineLinks
                        ? "underline decoration-zinc-400 underline-offset-2"
                        : "hover:underline"
                    }
                  >
                    {item.label}
                  </a>
                ) : (
                  <span>{item.label}</span>
                )}
              </span>
            ))}
          </div>
        )}
      </header>

      {order.map(renderSection)}
    </article>
  );
}
