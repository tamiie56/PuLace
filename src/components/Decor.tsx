// Small festive SVG decorations (static markup; animated with CSS classes).
// A hanging brass prodip (jhulano pradip): chain, finial, three chains holding a boat-shaped diya with a flame and a small ghonta (bell).
// `color` tints the flame and tassel, `len` is the length of the chain, `lit` switches the flame + glow on or off.
// (Kept under the name `Lantern` so every page that hangs one keeps working.)
export function Lantern({ color = "#c1121f", len = 24, id = "b", className = "", lit = true }: { color?: string; len?: number; id?: string; className?: string; lit?: boolean }) {
  return (
    <svg className={className} width="34" height={len + 82} viewBox={`0 0 34 ${len + 82}`} aria-hidden="true">
      <defs>
        <linearGradient id={`ln-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#f2a922" /><stop offset="1" stopColor="#a8761a" /></linearGradient>
        <radialGradient id={`lg-${id}`}><stop offset="0" stopColor="#ffd96a" stopOpacity=".6" /><stop offset="1" stopColor="#ffd96a" stopOpacity="0" /></radialGradient>
        <linearGradient id={`lf-${id}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={color} /><stop offset=".55" stopColor="#ffb02e" /><stop offset="1" stopColor="#fff8d8" /></linearGradient>
      </defs>
      <line x1="17" y1="0" x2="17" y2={len} stroke="#d98c12" strokeWidth="1.3" strokeDasharray="2.4 2" />
      <g transform={`translate(0 ${len})`}>
        {lit && <circle cx="17" cy="44" r="30" fill={`url(#lg-${id})`} />}
        <circle cx="17" cy="3" r="3" fill="none" stroke={`url(#ln-${id})`} strokeWidth="1.6" />
        <ellipse cx="17" cy="9" rx="2.6" ry="3.6" fill={`url(#ln-${id})`} />
        <path d="M17,12 L4,44 M17,12 L30,44 M17,12 L17,40" fill="none" stroke="#d98c12" strokeWidth="1" />
        {lit && <path className="flame" d="M17,26 Q23,35 17,43 Q11,35 17,26 Z" fill={`url(#lf-${id})`} style={{ filter: "drop-shadow(0 0 4px #ffd96a)" }} />}
        <path d="M2,44 Q17,64 32,44 Q30,53 23,57 H11 Q4,53 2,44 Z" fill={`url(#ln-${id})`} stroke="#8a5f12" strokeWidth=".7" />
        <ellipse cx="17" cy="44" rx="15" ry="3.2" fill={lit ? "#5a2410" : "#3a1608"} stroke="#8a5f12" strokeWidth=".6" />
        <path d="M9,52 Q17,57 25,52" fill="none" stroke="#fff4d0" strokeOpacity=".6" strokeWidth=".8" />
        <line x1="17" y1="57" x2="17" y2="62" stroke="#f2a922" strokeWidth="1.2" />
        <path d="M12,69 Q12,62 17,62 Q22,62 22,69 Z" fill={`url(#ln-${id})`} stroke="#8a5f12" strokeWidth=".5" />
        <circle cx="17" cy="71" r="1.5" fill="#f2a922" />
        <path d="M17,72 L14,80 M17,72 L17,82 M17,72 L20,80" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// Red + gold corner sash with an alpana flower (replaces the old gift ribbon).
export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <polygon points="50,0 82,0 120,38 120,70" fill="#c1121f" />
      <polygon points="62,0 70,0 120,50 120,58" fill="#f2a922" />
      <g transform="translate(96 24) rotate(22)">
        <rect x="-13" y="-13" width="26" height="26" fill="#f6d98a" stroke="#a8761a" strokeWidth="1" />
        <rect x="-13" y="-13" width="26" height="26" transform="rotate(45)" fill="#f2a922" stroke="#a8761a" strokeWidth="1" />
        <circle r="5" fill="#c1121f" />
      </g>
    </svg>
  );
}

export function Sticker({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[92px] w-[92px] ${className}`} aria-hidden="true">
      <svg className="spin-slow absolute inset-0" viewBox="0 0 96 96">
        <defs><path id="ring" d="M48,48 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
        <circle cx="48" cy="48" r="46" fill="#c1121f" /><circle cx="48" cy="48" r="43" fill="none" stroke="#f6d98a" strokeOpacity=".8" strokeDasharray="3 3" />
        <text fontSize="8" fontWeight="800" letterSpacing="1.5" fill="#f6d98a"><textPath href="#ring">PUJO10 ✦ SUBHO PUJO ✦ PUJO10 ✦</textPath></text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="font-display text-2xl font-bold leading-none">10%</span>
        <span className="text-[9px] font-extrabold tracking-widest text-[#f6d98a]">OFF</span>
      </div>
    </div>
  );
}
