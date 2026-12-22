import { useState } from "react";
import { Plus, X } from "lucide-react";
import { TECH_SKILL_SUGGESTIONS } from "../../utils/storage";
import ItemControls from "./ItemControls";

export default function SkillsEditor({
  resume,
  addListItem,
  updateListItem,
  removeListItem,
  moveListItem,
}) {
  const [drafts, setDrafts] = useState({});
  const groups = resume.skillGroups || [];

  const addSkill = (group, raw) => {
    const val = raw.trim();
    if (!val) return;
    if (!group.items.includes(val)) {
      updateListItem("skillGroups", group.id, { items: [...group.items, val] });
    }
    setDrafts((prev) => ({ ...prev, [group.id]: "" }));
  };

  const removeSkill = (group, skill) => {
    updateListItem("skillGroups", group.id, {
      items: group.items.filter((item) => item !== skill),
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] text-zinc-500">Group skills by category.</p>
        <button
          type="button"
          onClick={() => addListItem("skillGroups", { category: "Cloud & Databases", items: [] })}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F102B] text-white text-[11px] font-semibold hover:bg-zinc-800 cursor-pointer shrink-0"
        >
          <Plus size={12} aria-hidden="true" />
          <span>Add Group</span>
        </button>
      </div>

      {groups.map((group, idx) => {
        const suggestions =
          TECH_SKILL_SUGGESTIONS[group.category] ||
          Object.values(TECH_SKILL_SUGGESTIONS).flat().slice(0, 8);

        return (
          <div key={group.id} className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`sk-cat-${group.id}`} className="sr-only">
                Category name
              </label>
              <input
                id={`sk-cat-${group.id}`}
                type="text"
                value={group.category}
                onChange={(e) => updateListItem("skillGroups", group.id, { category: e.target.value })}
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-bold text-zinc-900 focus:border-[#4639C9] focus:outline-none"
              />
              <ItemControls
                index={idx}
                total={groups.length}
                label={`skill group ${idx + 1}`}
                onMoveUp={() => moveListItem("skillGroups", idx, -1)}
                onMoveDown={() => moveListItem("skillGroups", idx, 1)}
                onRemove={() => removeListItem("skillGroups", group.id)}
              />
            </div>

            {group.items.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-800"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(group, skill)}
                      aria-label={`Remove ${skill}`}
                      className="text-zinc-400 hover:text-red-600 cursor-pointer"
                    >
                      <X size={11} aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-1.5">
              <label htmlFor={`sk-in-${group.id}`} className="sr-only">
                Add skill
              </label>
              <input
                id={`sk-in-${group.id}`}
                type="text"
                value={drafts[group.id] || ""}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [group.id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    addSkill(group, drafts[group.id] || "");
                  }
                }}
                placeholder="Type skill + Enter..."
                className="flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-900 focus:border-[#4639C9] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => addSkill(group, drafts[group.id] || "")}
                className="px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-[11px] font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1">
              {suggestions
                .filter((s) => !group.items.includes(s))
                .map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => addSkill(group, s)}
                    className="px-2 py-0.5 rounded-full bg-zinc-200/70 hover:bg-zinc-200 text-[10px] text-zinc-700 cursor-pointer"
                  >
                    + {s}
                  </button>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
