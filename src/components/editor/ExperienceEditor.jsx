import { Sparkles } from "lucide-react";
import { ACTION_VERBS } from "../../utils/storage";
import { EmptyBox, Field, ItemCard, SectionTop, TextAreaField } from "./ui";

export default function ExperienceEditor({
  resume,
  addListItem,
  updateListItem,
  removeListItem,
  moveListItem,
}) {
  const items = resume.experience || [];

  const appendVerb = (item, verb) => {
    const existing = (item.bullets || []).filter((line) => line.trim() !== "");
    updateListItem("experience", item.id, { bullets: [...existing, `${verb} `] });
  };

  return (
    <div className="space-y-3">
      <SectionTop
        description="Internships or work roles (hidden when empty)."
        addLabel="Add Role"
        onAdd={() =>
          addListItem("experience", {
            company: "",
            role: "",
            location: "",
            startDate: "",
            endDate: "",
            current: false,
            bullets: [""],
          })
        }
      />

      {items.length === 0 ? (
        <EmptyBox text="No experience added yet. Click Add Role to include internships or jobs." />
      ) : (
        items.map((item, idx) => (
          <ItemCard
            key={item.id}
            title={
              item.role || item.company
                ? `${item.role || "Role"} — ${item.company || "Company"}`
                : `Role #${idx + 1}`
            }
            index={idx}
            total={items.length}
            label={`experience ${idx + 1}`}
            onMoveUp={() => moveListItem("experience", idx, -1)}
            onMoveDown={() => moveListItem("experience", idx, 1)}
            onRemove={() => removeListItem("experience", item.id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field
                id={`exp-role-${item.id}`}
                label="Role / Title"
                type="text"
                value={item.role}
                onChange={(e) => updateListItem("experience", item.id, { role: e.target.value })}
                placeholder="Software Engineer Intern"
              />
              <Field
                id={`exp-comp-${item.id}`}
                label="Company"
                type="text"
                value={item.company}
                onChange={(e) => updateListItem("experience", item.id, { company: e.target.value })}
                placeholder="Acme Tech"
              />
              <Field
                id={`exp-loc-${item.id}`}
                label="Location"
                type="text"
                value={item.location}
                onChange={(e) => updateListItem("experience", item.id, { location: e.target.value })}
                placeholder="Remote"
              />
              <div className="grid grid-cols-2 gap-1.5">
                <Field
                  id={`exp-st-${item.id}`}
                  label="Start"
                  type="text"
                  value={item.startDate}
                  onChange={(e) => updateListItem("experience", item.id, { startDate: e.target.value })}
                  placeholder="May 2025"
                />
                <Field
                  id={`exp-en-${item.id}`}
                  label="End"
                  type="text"
                  disabled={item.current}
                  value={item.current ? "Present" : item.endDate}
                  onChange={(e) => updateListItem("experience", item.id, { endDate: e.target.value })}
                  placeholder="Aug 2025"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(item.current)}
                onChange={(e) =>
                  updateListItem("experience", item.id, {
                    current: e.target.checked,
                    endDate: e.target.checked ? "Present" : "",
                  })
                }
                className="h-3.5 w-3.5 rounded accent-[#4639C9]"
              />
              <span>Currently working here</span>
            </label>

            <div>
              <TextAreaField
                id={`exp-bul-${item.id}`}
                label="Bullets"
                hint="(1 per line; **word** for bold)"
                rows={3}
                value={(item.bullets || []).join("\n")}
                onChange={(e) =>
                  updateListItem("experience", item.id, { bullets: e.target.value.split("\n") })
                }
                placeholder="Built REST APIs serving..."
              />
              <div className="flex flex-wrap items-center gap-1 mt-1">
                <Sparkles size={10} className="text-zinc-400" aria-hidden="true" />
                {ACTION_VERBS.map((verb) => (
                  <button
                    key={verb}
                    type="button"
                    onClick={() => appendVerb(item, verb)}
                    className="px-1.5 py-0.5 rounded bg-white border border-zinc-200 text-[10px] text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                  >
                    + {verb}
                  </button>
                ))}
              </div>
            </div>
          </ItemCard>
        ))
      )}
    </div>
  );
}
