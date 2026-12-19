// Hand-drawn Durga Puja illustrations (all SVG, no images): dhak, dhunuchi, shankha, kalash (ghot), joba, padma, Lakshmir pa, aam-pata toran.
type P = { className?: string };

// Dhak — the big drum of the dhaki, with two kathi (sticks) that keep beating.
export function Dhak({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 140 100" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id="dk-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c46a3a" /><stop offset="1" stopColor="#7a3a1d" /></linearGradient>
      </defs>
      <ellipse cx="70" cy="95" rx="50" ry="4" fill="#1c0508" opacity=".22" />
      {/* feathery plume on top */}
      <g fill="#fffaf0" stroke="#e6d3a6" strokeWidth=".5">
        <ellipse cx="70" cy="8" rx="5" ry="15" /><ellipse cx="70" cy="8" rx="5" ry="14" transform="rotate(-28 70 22)" /><ellipse cx="70" cy="8" rx="5" ry="14" transform="rotate(28 70 22)" />
      </g>
      <g className="dhak-body">
        <path d="M24,28 Q70,10 116,28 L116,72 Q70,90 24,72 Z" fill="url(#dk-b)" stroke="#5a2410" strokeWidth="1.2" />
        <path d="M24,47 Q70,60 116,47 L116,56 Q70,69 24,56 Z" fill="#b3202c" />
        <path d="M28,30 L40,72 L52,26 L64,76 L76,24 L88,76 L100,26 L112,72" fill="none" stroke="#f6e7c8" strokeWidth="1.6" strokeLinejoin="round" />
        {[24, 116].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="50" rx="10" ry="23" fill="#f6e7c8" stroke="#7a3a1d" strokeWidth="1.4" />
            <ellipse cx={x} cy="50" rx="5.5" ry="14" fill="none" stroke="#b3202c" strokeWidth="1.2" />
            <circle cx={x} cy="50" r="2.4" fill="#d79a2b" />
          </g>
        ))}
      </g>
      {/* the two kathi */}
      <g className="dhak-stick"><path d="M96,6 L123,40" stroke="#7a4d2a" strokeWidth="3.2" strokeLinecap="round" /><circle cx="123.5" cy="40.5" r="3.6" fill="#c1272d" /></g>
      <g className="dhak-stick [animation-delay:-.3s]"><path d="M82,2 L103,43" stroke="#7a4d2a" strokeWidth="3.2" strokeLinecap="round" /><circle cx="103.5" cy="43.5" r="3.6" fill="#c1272d" /></g>
    </svg>
  );
}

// Dhunuchi — earthen incense burner with rising smoke and glowing embers.
export function Dhunuchi({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 70 100" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id="dn-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c46a3a" /><stop offset="1" stopColor="#7a3a1d" /></linearGradient>
      </defs>
      <g fill="none" stroke="#fdf3e6" strokeWidth="3.2" strokeLinecap="round">
        <path className="smoke" d="M35,36 C27,28 43,20 35,9" />
        <path className="smoke [animation-delay:-1.1s]" d="M25,38 C18,30 33,24 26,14" />
        <path className="smoke [animation-delay:-2.2s]" d="M45,38 C38,31 53,24 46,13" />
      </g>
      <path d="M11,50 Q-2,50 1,60 Q4,68 14,60" fill="none" stroke="#a8512f" strokeWidth="4" strokeLinecap="round" />
      <path d="M10,46 H60 Q58,62 35,66 Q12,62 10,46 Z" fill="url(#dn-b)" stroke="#5a2410" strokeWidth="1.2" />
      <ellipse cx="35" cy="46" rx="25" ry="5.5" fill="#3a1608" />
      <ellipse className="flame" cx="35" cy="45.4" rx="19" ry="3.4" fill="#ff8a2a" />
      <circle cx="28" cy="44.6" r="1.4" fill="#ffd27a" /><circle cx="38" cy="45.6" r="1.2" fill="#ffd27a" /><circle cx="43" cy="44.4" r="1.4" fill="#ffd27a" />
      <path d="M28,66 L26,88 H44 L42,66 Z" fill="url(#dn-b)" stroke="#5a2410" strokeWidth="1" />
      <path d="M19,88 H51 L47,96 H23 Z" fill="#a8512f" stroke="#5a2410" strokeWidth="1" />
      <path d="M13,54 Q35,66 57,54" fill="none" stroke="#f6d98a" strokeWidth="1.4" strokeDasharray="2 3" />
    </svg>
  );
}

// Shankha — conch shell with the red-and-gold band, blown at Sandhi Puja (ulu-ulu!).
export function Shankha({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 90 80" aria-hidden="true" overflow="visible">
      <path d="M8,44 C4,20 30,8 52,12 C74,16 86,34 80,52 C74,68 52,74 34,68 C22,64 10,58 8,44 Z" fill="#fffaf0" stroke="#d79a2b" strokeWidth="1.8" />
      <path d="M76,22 Q89,13 87,27 Q85,34 78,36" fill="#fffaf0" stroke="#d79a2b" strokeWidth="1.6" />
      <path d="M52,12 C40,18 36,34 46,44 C54,52 66,50 68,40" fill="none" stroke="#d79a2b" strokeWidth="1.4" />
      <path d="M62,14 C52,24 54,36 62,40" fill="none" stroke="#d79a2b" strokeWidth="1.2" opacity=".8" />
      <path d="M12,38 Q22,32 28,46" fill="none" stroke="#b3202c" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M10,46 Q18,42 24,52" fill="none" stroke="#f2a922" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="14" cy="55" rx="8" ry="5.5" transform="rotate(-24 14 55)" fill="#f6d9d0" stroke="#d79a2b" strokeWidth="1.2" />
    </svg>
  );
}

// Kalash / ghot — the sacred pot with aam-pata (mango leaves) and a coconut wrapped in red cloth.
export function Kalash({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 80 110" aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id="kl-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8c1426" /><stop offset=".5" stopColor="#d12a3f" /><stop offset="1" stopColor="#8c1426" /></linearGradient>
      </defs>
      {[-66, -44, -22, 0, 22, 44, 66].map((a) => (
        <g key={a} transform={`rotate(${a} 40 52)`}>
          <path d="M40,52 Q48,32 40,10 Q32,32 40,52 Z" fill="#3f7d3a" stroke="#2a5a28" strokeWidth=".7" />
          <path d="M40,50 V14" stroke="#2a5a28" strokeWidth=".6" opacity=".7" />
        </g>
      ))}
      <ellipse cx="40" cy="31" rx="11" ry="13" fill="#8b5a2b" stroke="#5a3a18" strokeWidth=".8" />
      <path d="M29,26 Q40,19 51,26 L51,31 Q40,24 29,31 Z" fill="#b3202c" />
      <circle cx="36" cy="37" r="1.3" fill="#3a2410" /><circle cx="44" cy="37" r="1.3" fill="#3a2410" /><circle cx="40" cy="41" r="1.3" fill="#3a2410" />
      <rect x="27" y="49" width="26" height="8" rx="2" fill="#d79a2b" stroke="#8a5f12" strokeWidth=".6" />
      <path d="M26,57 Q12,77 23,102 H57 Q68,77 54,57 Z" fill="url(#kl-b)" stroke="#5a0f1a" strokeWidth="1" />
      <path d="M21,84 Q40,92 59,84" fill="none" stroke="#f6d98a" strokeWidth="1.2" />
      {[24, 32, 40, 48, 56].map((x, i) => <circle key={x} cx={x} cy={86 + (i === 0 || i === 4 ? -1 : i === 2 ? 3 : 1)} r="1.5" fill="#fdf3e6" />)}
      <g transform="translate(40 71)"><g fill="#fdf3e6">{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx="0" cy="-6.5" rx="3" ry="6" transform={`rotate(${r})`} />)}</g><circle r="2.8" fill="#f2a922" /></g>
    </svg>
  );
}

// Joba (hibiscus) — Maa's favourite red flower.
export function Joba({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true" overflow="visible">
      {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="30" cy="16" rx="11" ry="16" transform={`rotate(${r} 30 30)`} fill="#d4202c" stroke="#8c1426" strokeWidth=".8" />)}
      <circle cx="30" cy="30" r="7" fill="#8c1426" />
      <path d="M30,30 Q40,22 47,11" fill="none" stroke="#f6d98a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="47" cy="11" r="3" fill="#ffd23b" /><circle cx="43.5" cy="14" r="1.6" fill="#ffd23b" /><circle cx="50" cy="15" r="1.6" fill="#ffd23b" />
    </svg>
  );
}

// Padma (lotus) — Devi's seat.
export function Padma({ className = "" }: P) {
  return (
    <svg className={className} viewBox="0 0 100 64" aria-hidden="true" overflow="visible">
      {[-58, -30, 30, 58].map((a) => <path key={a} d="M50,60 Q66,32 50,8 Q34,32 50,60 Z" transform={`rotate(${a} 50 60)`} fill="#f7b3c2" stroke="#c1272d" strokeWidth="1" />)}
      <path d="M50,60 Q66,32 50,4 Q34,32 50,60 Z" fill="#fde1e7" stroke="#c1272d" strokeWidth="1.1" />
      <path d="M50,56 V16" stroke="#c1272d" strokeWidth=".7" opacity=".5" />
      <ellipse cx="50" cy="60" rx="26" ry="3.4" fill="#3f7d3a" opacity=".85" />
    </svg>
  );
}

// Lakshmir pa — rice-paste footprints walking into the home, drawn as a divider.
export function LakshmiPa({ className = "", count = 12 }: P & { count?: number }) {
  const toes: [number, number, number][] = [[-4.2, -9.8, 1.5], [-1.9, -11.6, 1.6], [0.6, -12, 1.7], [3, -11, 1.5], [4.8, -8.8, 1.3]];
  return (
    <svg className={className} viewBox={`0 0 ${count * 34} 34`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g fill="#c1272d" opacity=".8">
        {Array.from({ length: count }, (_, i) => (
          <g key={i} transform={`translate(${i * 34 + 17} ${i % 2 ? 24 : 10}) rotate(90)`}>
            <ellipse cx="0" cy="0" rx="4.5" ry="9" /><ellipse cx="0" cy="9" rx="3.6" ry="4.2" />
            {toes.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}
          </g>
        ))}
      </g>
    </svg>
  );
}

// Aam-pata toran — mango-leaf garland with marigolds, hung over the doorway of every Bengali Pujo.
export function Toran({ className = "" }: P) {
  return (
    <svg className={`block w-full ${className}`} height="54" aria-hidden="true">
      <defs>
        <pattern id="toran-p" width="40" height="54" patternUnits="userSpaceOnUse">
          <path d="M20,6 Q31,26 20,50 Q9,26 20,6 Z" fill="#3f7d3a" stroke="#2a5a28" strokeWidth=".8" />
          <path d="M20,9 V46" stroke="#2a5a28" strokeWidth=".6" opacity=".7" />
          <circle cx="20" cy="6" r="4.4" fill="#f08a24" /><circle cx="20" cy="6" r="1.8" fill="#fff4d0" />
        </pattern>
      </defs>
      <rect y="4" width="100%" height="2" fill="#d79a2b" />
      <rect width="100%" height="54" fill="url(#toran-p)" />
    </svg>
  );
}
