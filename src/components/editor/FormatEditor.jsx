import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, RotateCcw, Shuffle } from "lucide-react";
import { BUILTIN_SECTION_LABELS, FONT_SIZES, FONT_STYLES } from "../../utils/storage";

export default function FormatEditor({
  resume,
  updateTheme,
  moveSectionOrder,
  onAddCustomSection,
  loadRandomSample,
  resetToEmpty,
}) {
  const theme = resume.theme;
  const order = theme.sectionOrder || [];
  const hidden = theme.hiddenSections || [];
  const customMap = Object.fromEntries((resume.customSections || []).map((s) => [s.id, s.title || "Custom Section"]));

  const toggleSection = (key) => {
    const next = hidden.includes(key) ? hidden.filter((id) => id !== key) : [...hidden, key];
    updateTheme({ hiddenSections: next });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <fieldset className="space-y-1.5">
          <legend className="text-[11px] font-semibold text-zinc-700">Font Style</legend>
          <div className="flex flex-wrap gap-1">
            {FONT_STYLES.map((font) => (
              <button
                key={font.id}
                type="button"
                aria-pressed={theme.fontStyle === font.id}
                onClick={() => updateTheme({ fontStyle: font.id })}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${font.styleClass} ${
                  theme.fontStyle === font.id
                    ? "border-[#4639C9] bg-[#4639C9] text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {font.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-1.5">
          <legend className="text-[11px] font-semibold text-zinc-700">Resume Text Size</legend>
          <div className="flex flex-wrap gap-1">
            {FONT_SIZES.map((sz) => (
              <button
                key={sz.id}
                type="button"
                aria-pressed={theme.fontSize === sz.id}
                onClick={() => updateTheme({ fontSize: sz.id })}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ${
                  theme.fontSize === sz.id
                    ? "border-[#4639C9] bg-[#4639C9] text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-zinc-700">Section Order & Visibility</span>
          <button
            type="button"
            onClick={onAddCustomSection}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0F102B] text-white px-2 py-1 text-[10px] font-semibold hover:bg-zinc-800 cursor-pointer"
          >
            <Plus size={11} aria-hidden="true" />
            <span>Add Custom Section</span>
          </button>
        </div>

        <div className="space-y-1">
          {order.map((key, idx) => {
            const isHidden = hidden.includes(key);
            const label = BUILTIN_SECTION_LABELS[key] || customMap[key] || key;
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/70 px-2.5 py-1"
              >
                <span className={`text-[11px] font-semibold ${isHidden ? "text-zinc-400 line-through" : "text-zinc-800"}`}>
                  {label}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSectionOrder(key, -1)}
                    aria-label={`Move ${label} up`}
                    className="p-1 rounded border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp size={11} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === order.length - 1}
                    onClick={() => moveSectionOrder(key, 1)}
                    aria-label={`Move ${label} down`}
                    className="p-1 rounded border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown size={11} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSection(key)}
                    aria-label={`${isHidden ? "Show" : "Hide"} ${label}`}
                    className="p-1 rounded border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                  >
                    {isHidden ? <EyeOff size={11} aria-hidden="true" /> : <Eye size={11} aria-hidden="true" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-zinc-100">
        <button
          type="button"
          onClick={loadRandomSample}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4639C9] hover:underline cursor-pointer"
        >
          <Shuffle size={12} aria-hidden="true" />
          <span>Random Sample Resume</span>
        </button>
        <button
          type="button"
          onClick={resetToEmpty}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500 hover:text-red-600 cursor-pointer"
        >
          <RotateCcw size={12} aria-hidden="true" />
          <span>Clear All</span>
        </button>
      </div>
    </div>
  );
}
