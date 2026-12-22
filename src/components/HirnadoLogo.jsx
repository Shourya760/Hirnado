export default function HirnadoLogo({ showTagline = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Funnel / whirlwind mark: coral top bar + 3 indigo bars */}
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-hidden="true">
        <rect x="1" y="2" width="32" height="5" rx="2.5" fill="#FF6B3D" />
        <rect x="5" y="9.5" width="24" height="5" rx="2.5" fill="#4639C9" />
        <rect x="9.5" y="17" width="15" height="5" rx="2.5" fill="#4639C9" />
        <rect x="13" y="24.5" width="8" height="4.5" rx="2.25" fill="#4639C9" />
      </svg>

      <div className="leading-none">
        <div className="text-xl font-extrabold tracking-tight">
          <span className="text-[#0F102B]">hir</span>
          <span className="text-[#4639C9]">nado</span>
        </div>
        {showTagline && (
          <p className="mt-0.5 text-[11px] font-medium text-zinc-500">
            Your resume, at whirlwind speed.
          </p>
        )}
      </div>
    </div>
  );
}
