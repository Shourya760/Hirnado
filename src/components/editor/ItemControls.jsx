import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";

export default function ItemControls({ index, total, label, onMoveUp, onMoveDown, onRemove }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={index === 0}
        onClick={onMoveUp}
        aria-label={`Move ${label} up`}
        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowUp size={13} aria-hidden="true" />
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={onMoveDown}
        aria-label={`Move ${label} down`}
        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowDown size={13} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 cursor-pointer"
      >
        <Trash2 size={13} aria-hidden="true" />
      </button>
    </div>
  );
}
