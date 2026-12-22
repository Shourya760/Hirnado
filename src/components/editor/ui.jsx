import { Plus } from "lucide-react";
import ItemControls from "./ItemControls";

export const INPUT_CLASS =
  "mt-0.5 w-full rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-[#4639C9] focus:outline-none";

export function Field({ id, label, className = "", ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[11px] font-semibold text-zinc-700">
        {label}
      </label>
      <input id={id} className={INPUT_CLASS} {...props} />
    </div>
  );
}

export function TextAreaField({ id, label, hint, className = "", ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[11px] font-semibold text-zinc-700">
        {label} {hint && <span className="font-normal text-zinc-400">{hint}</span>}
      </label>
      <textarea id={id} className={INPUT_CLASS} {...props} />
    </div>
  );
}

export function SectionTop({ description, addLabel, onAdd }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <p className="text-[11px] text-zinc-500">{description}</p>
      <button
        type="button"
        onClick={onAdd}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F102B] text-white text-[11px] font-semibold hover:bg-zinc-800 cursor-pointer shrink-0"
      >
        <Plus size={12} aria-hidden="true" />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}

export function EmptyBox({ text }) {
  return (
    <p className="rounded-xl border border-dashed border-zinc-200 p-4 text-center text-[11px] text-zinc-500">
      {text}
    </p>
  );
}

export function ItemCard({ title, index, total, label, onMoveUp, onMoveDown, onRemove, children }) {
  return (
    <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-zinc-800 truncate">{title}</span>
        <ItemControls
          index={index}
          total={total}
          label={label}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          onRemove={onRemove}
        />
      </div>
      {children}
    </div>
  );
}
