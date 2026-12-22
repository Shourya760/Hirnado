import { EmptyBox, Field, ItemCard, SectionTop, TextAreaField } from "./ui";

export default function EducationEditor({
  resume,
  addListItem,
  updateListItem,
  removeListItem,
  moveListItem,
}) {
  const education = resume.education || [];

  return (
    <div className="space-y-3">
      <SectionTop
        description="Degrees, schools, GPA, and optional honors."
        addLabel="Add Education"
        onAdd={() =>
          addListItem("education", {
            school: "",
            degree: "",
            location: "",
            startDate: "",
            endDate: "",
            gpa: "",
            highlights: [],
          })
        }
      />

      {education.length === 0 ? (
        <EmptyBox text="No education entries yet." />
      ) : (
        education.map((edu, idx) => (
          <ItemCard
            key={edu.id}
            title={edu.degree || edu.school || `Education #${idx + 1}`}
            index={idx}
            total={education.length}
            label={`education ${idx + 1}`}
            onMoveUp={() => moveListItem("education", idx, -1)}
            onMoveDown={() => moveListItem("education", idx, 1)}
            onRemove={() => removeListItem("education", edu.id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field
                id={`edu-deg-${edu.id}`}
                label="Degree / Class"
                type="text"
                value={edu.degree}
                onChange={(e) => updateListItem("education", edu.id, { degree: e.target.value })}
                placeholder="Bachelor of Technology (B.Tech)"
              />
              <Field
                id={`edu-sch-${edu.id}`}
                label="School / College"
                type="text"
                value={edu.school}
                onChange={(e) => updateListItem("education", edu.id, { school: e.target.value })}
                placeholder="ABES Engineering College"
              />
              <div className="grid grid-cols-2 gap-1.5">
                <Field
                  id={`edu-st-${edu.id}`}
                  label="Start"
                  type="text"
                  value={edu.startDate}
                  onChange={(e) => updateListItem("education", edu.id, { startDate: e.target.value })}
                  placeholder="Sep 2024"
                />
                <Field
                  id={`edu-en-${edu.id}`}
                  label="End"
                  type="text"
                  value={edu.endDate}
                  onChange={(e) => updateListItem("education", edu.id, { endDate: e.target.value })}
                  placeholder="Sep 2028"
                />
              </div>
              <Field
                id={`edu-gpa-${edu.id}`}
                label="GPA / Percentage"
                type="text"
                value={edu.gpa}
                onChange={(e) => updateListItem("education", edu.id, { gpa: e.target.value })}
                placeholder="8.0/10 CGPA"
              />
            </div>

            <TextAreaField
              id={`edu-hi-${edu.id}`}
              label="Notes / Honors"
              hint='(start line with "- " for bullet)'
              rows={2}
              value={(edu.highlights || []).join("\n")}
              onChange={(e) =>
                updateListItem("education", edu.id, {
                  highlights: e.target.value ? e.target.value.split("\n") : [],
                })
              }
              placeholder={"Gold Medal – Technical Event\n- Won 1st Place in technical fest."}
            />
          </ItemCard>
        ))
      )}
    </div>
  );
}
