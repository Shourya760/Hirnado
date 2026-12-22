import { Plus, Trash2 } from "lucide-react";
import { Field, ItemCard, TextAreaField } from "./ui";

export default function CustomSectionEditor({
  section,
  onUpdateSection,
  onRemoveSection,
}) {
  const items = section.items || [];

  const updateItem = (itemId, fields) =>
    onUpdateSection(section.id, {
      items: items.map((it) => (it.id === itemId ? { ...it, ...fields } : it)),
    });

  const removeItem = (itemId) =>
    onUpdateSection(section.id, {
      items: items.filter((it) => it.id !== itemId),
    });

  const moveItem = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onUpdateSection(section.id, { items: copy });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-1.5">
        <Field
          id={`cust-title-${section.id}`}
          label="Section Title"
          className="flex-1"
          type="text"
          value={section.title}
          onChange={(e) => onUpdateSection(section.id, { title: e.target.value })}
          placeholder="Achievements / Publications"
        />
        <button
          type="button"
          onClick={() =>
            onUpdateSection(section.id, {
              items: [...items, { id: crypto.randomUUID(), heading: "", subheading: "", date: "", url: "", bullets: [""] }],
            })
          }
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F102B] text-white text-[11px] font-semibold hover:bg-zinc-800 cursor-pointer shrink-0"
        >
          <Plus size={12} aria-hidden="true" />
          <span>Add Item</span>
        </button>
        <button
          type="button"
          onClick={() => onRemoveSection(section.id)}
          aria-label="Delete this section"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 text-[11px] font-semibold hover:bg-red-100 cursor-pointer shrink-0"
        >
          <Trash2 size={12} aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>

      {items.map((item, idx) => (
        <ItemCard
          key={item.id}
          title={item.heading || `Entry #${idx + 1}`}
          index={idx}
          total={items.length}
          label={`entry ${idx + 1}`}
          onMoveUp={() => moveItem(idx, -1)}
          onMoveDown={() => moveItem(idx, 1)}
          onRemove={() => removeItem(item.id)}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Field
              id={`cust-h-${item.id}`}
              label="Title / Heading"
              type="text"
              value={item.heading}
              onChange={(e) => updateItem(item.id, { heading: e.target.value })}
              placeholder="Open Source Contributor"
            />
            <Field
              id={`cust-d-${item.id}`}
              label="Date / Year"
              type="text"
              value={item.date}
              onChange={(e) => updateItem(item.id, { date: e.target.value })}
              placeholder="2025"
            />
            <Field
              id={`cust-s-${item.id}`}
              label="Subtitle / Organization"
              type="text"
              value={item.subheading}
              onChange={(e) => updateItem(item.id, { subheading: e.target.value })}
              placeholder="Organization or context"
            />
            <Field
              id={`cust-u-${item.id}`}
              label="Link URL (optional)"
              type="url"
              inputMode="url"
              value={item.url || ""}
              onChange={(e) => updateItem(item.id, { url: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <TextAreaField
            id={`cust-b-${item.id}`}
            label="Bullets"
            hint="(1 per line; **word** for bold)"
            rows={2}
            value={(item.bullets || []).join("\n")}
            onChange={(e) => updateItem(item.id, { bullets: e.target.value.split("\n") })}
            placeholder="Merged 5+ pull requests..."
          />
        </ItemCard>
      ))}
    </div>
  );
}
