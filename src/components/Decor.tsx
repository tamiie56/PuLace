// Small festive SVG decorations (static markup; animated with CSS classes).
// A hanging Pujo lamp (prodip) with a little Bengal temple roof. `color` is the colour of the glass, `len` the length of the string.
export function Lantern({ color = "#c1121f", len = 24, id = "b", className = "" }: { color?: string; len?: number; id?: string; className?: string }) {
  return (
    <svg className={className} width="34" height={len + 82} viewBox={`0 0 34 ${len + 82}`} aria-hidden="true">
      <defs>
        <radialGradient id={`ln-${id}`} cx=".5" cy=".55" r=".6">
          <stop offset="0" stopColor="#fff4c4" /><stop offset=".45" stopColor={color} /><stop offset="1" stopColor={color} stopOpacity=".75" />
        </radialGradient>
        <radialGradient id={`lg-${id}`}><stop offset="0" stopColor="#ffd96a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd96a" stopOpacity="0" /></radialGradient>
      </defs>
      <line x1="17" y1="0" x2="17" y2={len} stroke="#d98c12" strokeWidth="1.2" />
      <g transform={`translate(0 ${len})`}>
        <circle cx="17" cy="42" r="30" fill={`url(#lg-${id})`} />
        <circle cx="17" cy="3" r="3" fill="none" stroke="#f2a922" strokeWidth="1.6" />
        <path d="M17 4 Q17 12 27 18 H7 Q17 12 17 4 Z" fill="#f2a922" />
        <path d="M7 18 Q17 14 27 18 Z" fill="#d98c12" />
        <path d="M8 18 H26 L30 46 Q30 56 24 62 H10 Q4 56 4 46 Z" fill={`url(#ln-${id})`} stroke="#f2a922" strokeWidth="1.6" />
        <path d="M17 18 V62 M11 18 Q8 40 10.5 62 M23 18 Q26 40 23.5 62" fill="none" stroke="#f2a922" strokeWidth="1" opacity=".85" />
        <ellipse className="flame" cx="17" cy="42" rx="3" ry="5.5" fill="#fff8d8" />
        <path d="M9 62 H25 L22 69 H12 Z" fill="#f2a922" />
        <line x1="17" y1="69" x2="17" y2="76" stroke="#f2a922" strokeWidth="1.4" />
        <circle cx="17" cy="78" r="2.4" fill="#f2a922" />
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
