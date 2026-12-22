import { EmptyBox, Field, ItemCard, SectionTop, TextAreaField } from "./ui";

export default function ProjectsEditor({
  resume,
  addListItem,
  updateListItem,
  removeListItem,
  moveListItem,
}) {
  const projects = resume.projects || [];

  return (
    <div className="space-y-3">
      <SectionTop
        description="Project title, URL, tech stack, and bullet points."
        addLabel="Add Project"
        onAdd={() =>
          addListItem("projects", { name: "", techStack: "", url: "", date: "", bullets: [""] })
        }
      />

      {projects.length === 0 ? (
        <EmptyBox text="No projects yet." />
      ) : (
        projects.map((proj, idx) => (
          <ItemCard
            key={proj.id}
            title={proj.name || `Project #${idx + 1}`}
            index={idx}
            total={projects.length}
            label={`project ${idx + 1}`}
            onMoveUp={() => moveListItem("projects", idx, -1)}
            onMoveDown={() => moveListItem("projects", idx, 1)}
            onRemove={() => removeListItem("projects", proj.id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field
                id={`proj-name-${proj.id}`}
                label="Project Name"
                type="text"
                value={proj.name}
                onChange={(e) => updateListItem("projects", proj.id, { name: e.target.value })}
                placeholder="Fixx – Editorial Platform"
              />
              <Field
                id={`proj-date-${proj.id}`}
                label="Date Range"
                type="text"
                value={proj.date}
                onChange={(e) => updateListItem("projects", proj.id, { date: e.target.value })}
                placeholder="Aug 2026 - Present"
              />
              <Field
                id={`proj-stack-${proj.id}`}
                label="Tech Stack"
                type="text"
                value={proj.techStack}
                onChange={(e) => updateListItem("projects", proj.id, { techStack: e.target.value })}
                placeholder="React 19, Tailwind CSS 4, Node.js"
              />
              <Field
                id={`proj-url-${proj.id}`}
                label="Project URL (shows ↗ icon)"
                type="url"
                inputMode="url"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={proj.url}
                onChange={(e) => updateListItem("projects", proj.id, { url: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>

            <TextAreaField
              id={`proj-bul-${proj.id}`}
              label="Highlights"
              hint="(1 per line; **word** for bold)"
              rows={3}
              value={(proj.bullets || []).join("\n")}
              onChange={(e) =>
                updateListItem("projects", proj.id, { bullets: e.target.value.split("\n") })
              }
              placeholder="Developed a **full-stack web app** using React and Node.js..."
            />
          </ItemCard>
        ))
      )}
    </div>
  );
}
