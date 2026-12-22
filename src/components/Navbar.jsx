import { FileDown, FileUp, Plus, Shuffle } from "lucide-react";
import HirnadoLogo from "./HirnadoLogo";
import { FONT_SIZES, FONT_STYLES } from "../utils/storage";

export default function Navbar({
  theme,
  onUpdateTheme,
  onAddSection,
  onRandomSample,
  onOpenImport,
  onExportPdf,
}) {
  return (
    <header className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-14 py-2 flex flex-wrap items-center justify-between gap-3">
        <HirnadoLogo showTagline />

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Font switcher */}
          <div
            role="group"
            aria-label="Font family"
            className="hidden md:flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5"
          >
            {FONT_STYLES.map((font) => {
              const active = theme?.fontStyle === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateTheme({ fontStyle: font.id })}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${font.styleClass} ${
                    active ? "bg-white text-[#0F102B] shadow-2xs" : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {font.id === "sans" ? "Sans" : font.id === "serif" ? "Serif" : "Mono"}
                </button>
              );
            })}
          </div>

          {/* Size switcher */}
          <div
            role="group"
            aria-label="Resume font size"
            className="hidden sm:flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5"
          >
            {FONT_SIZES.map((sz) => {
              const active = theme?.fontSize === sz.id;
              return (
                <button
                  key={sz.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onUpdateTheme({ fontSize: sz.id })}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold uppercase transition cursor-pointer ${
                    active ? "bg-white text-[#0F102B] shadow-2xs" : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {sz.id === "sm" ? "S" : sz.id === "md" ? "M" : "L"}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onAddSection}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-[#0F102B] px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
          >
            <Plus size={13} aria-hidden="true" />
            <span>Section</span>
          </button>

          <button
            type="button"
            onClick={onRandomSample}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-zinc-700 px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
            title="Load a random sample resume"
          >
            <Shuffle size={12} aria-hidden="true" />
            <span>Random</span>
          </button>

          <button
            type="button"
            onClick={onOpenImport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 text-[#0F102B] px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
          >
            <FileUp size={13} aria-hidden="true" />
            <span>Import</span>
          </button>

          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4639C9] hover:bg-[#3a2eb0] text-white px-3 py-1.5 text-[11px] sm:text-xs font-bold shadow-xs transition cursor-pointer active:scale-95"
          >
            <FileDown size={13} aria-hidden="true" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
